"""Grava as falas do Bip com voz neural (Kokoro, voz pf_dora, licença Apache 2.0). Só grava o que falta.

  pip install kokoro-onnx soundfile num2words      (e ter o ffmpeg)
  baixe kokoro-v1.0.onnx e voices-v1.0.bin de github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
  node testes/falas.mjs > /tmp/falas.json
  python ferramentas/voz.py /tmp/falas.json PASTA_DO_MODELO [--tudo]

Palavra dita errado? Ajuste TROCAS ou INGLES, apague o mp3 da frase e rode de novo.
"""
import json, re, subprocess, sys
from pathlib import Path

VOZ, VELOCIDADE = 'pf_dora', 1.08
ritmo = lambda t: .92 if len(t) <= 13 else .98 if any(re.search(rf'\b{w}\b', t) for w in INGLES) else VELOCIDADE  # curta e com inglês: mais devagar
SITE = Path(__file__).resolve().parent.parent / 'site' / 'voz'
UF = {'BH': 'Belo Horizonte', 'SP': 'São Paulo', 'RJ': 'Rio de Janeiro', 'MG': 'Minas Gerais'}
# termos em inglês, na pronúncia certa (alfabeto fonético)
INGLES = {'WHERE': 'wˈɛɹ', 'LEFT JOIN': 'lˈɛft ʤˈɔɪn', 'INNER JOIN': 'ˈɪnɚ ʤˈɔɪn', 'JOIN': 'ʤˈɔɪn', 'LEFT': 'lˈɛft', 'INNER': 'ˈɪnɚ',
          'GROUP BY': 'ɡɾˈup bˈaɪ', 'ORDER BY': 'ˈɔɹdɚ bˈaɪ', 'COUNT': 'kˈaʊnt', 'AND': 'ˈænd', 'OR': 'ˈɔɹ', 'DISTINCT': 'dɪstˈɪŋkt',
          'HAVING': 'hˈævɪŋ', 'SELECT': 'səlˈɛkt', 'FROM': 'fɹˈʌm', 'Bug': 'bˈʌɡ'}
TROCAS = [(r'(\d)\.(\d{3})\b', r'\1\2'), (r'(\d),0(\d)', r'\1 vírgula zero \2'), (r'(\d),(\d)', r'\1 vírgula \2'), (r'(\d+)/(\d+)', r'\1 em \2'), (r'%', ' por cento'), (r'−', ' menos '), (r'÷', ' dividido por '), (r'×', ' vezes '), (r'\b(FALSA|EXCETO)\b', lambda m: m[1].lower()), (r'sinal <>', 'sinal de menor e maior'), (r'<>', ' diferente de '), (r'>=', ' maior ou igual a '), (r'<=', ' menor ou igual a '), (r'=', ' igual a '), (r'<', ' menor que '),
          (r'>', ' maior que '), (r'\+', ' mais '), (r'W, A, S, D', 'dáblio, á, ésse, dê'), (r'aperte E\b', 'aperte a tecla é'), (r'(tecla|botão) E\b', r'\1 é'),
          (r'\b(do|de|no) (RJ)\b', 'do Rio de Janeiro'), (r'\bdo (SP|BH|MG)\b', r'de \1'), (r'\b(\w+)_id\b', r'\1 i dê'), (r'\b[Ii]ds\b', 'i dês'), (r'\b[Ii]d\b', 'i dê'),
          (r'\buf\b|\bUF\b', 'u éfe'), (r'\bNULL\b', 'nulo'), (r'\bASC\b', 'ásqui'), (r'\bDESC\b', 'désqui'), (r'\bSQL\b', 'ésse quê éle'), (r'\bTED\b', 'téd'),
          (r'\bpix\b', 'Pix'), (r'Raio-X', 'raio xis'), (r'Bug-Mor', 'Bug Mor'), (r'1ª', 'primeira'), (r'2ª', 'segunda'), (r'3ª', 'terceira'),
          (r'\bNÃO\b', 'não'), (r'\bTODOS\b', 'todos'), (r'\bINCORRETA\b', 'incorreta'), (r'(Letra|letra) A\b', r'\1 á'), (r'(Letra|letra) B\b', r'\1 bê'),
          (r'(Letra|letra) C\b', r'\1 cê'), (r'(Letra|letra) D\b', r'\1 dê'), (r'(Letra|letra) E\b', r'\1 é'), (r' – ', ', '), (r'\bV\b', 'verdadeiro'), (r'\bF\b', 'falso'), (r'\bIII\b', 'três'), (r'\bII\b', 'dois'), (r'\bI\b', 'um'), (r'''['"“”*()]''', ' ')]
FEM = r'linhas?|vendas?|notas?|lojas?|tabelas?|regras?|quest(?:ão|ões)|consultas?|vezes|vez|letras?|caixas?'


def escreve(t):
    """Texto de tela -> texto para falar."""
    from num2words import num2words
    for a, b in TROCAS:
        t = re.sub(a, b, t)
    for a, b in UF.items():
        t = re.sub(rf'\b{a}\b', b, t)

    def num(m):
        w = num2words(int(m[1]), lang='pt_BR')
        if m[2]:
            w = re.sub(r'\bum$', 'uma', w)
            w = re.sub(r'\bdois$', 'duas', w)
        return w + (m[2] or '')
    t = re.sub(rf'\b(\d+)( (?:{FEM})\b)?', num, t)
    return re.sub(r'\s+([.,;:!?])', r'\1', re.sub(r'\s+', ' ', t)).strip()


def fonemas(tok, t):
    alvo = '|'.join(sorted(map(re.escape, INGLES), key=len, reverse=True))
    out = []
    for p in re.split(rf'\b({alvo})\b', escreve(t)):
        if p in INGLES:
            out.append(' ' + INGLES[p] + ' ')
        elif re.search(r'\w', p):
            ini, fim = re.match(r'^[\s.,;:!?]*', p)[0], re.search(r'[\s.,;:!?]*$', p)[0]
            out.append(ini + tok.phonemize(p[len(ini):len(p) - len(fim) or None], 'pt-br').strip() + fim)
        else:
            out.append(p)
    return re.sub(r'\s+([.,;:!?])', r'\1', re.sub(r'\s+', ' ', ''.join(out))).strip()


def apara(a, sr):
    """Tira o silêncio das pontas e nivela o volume."""
    import numpy as np
    j = int(sr * .01)
    e = np.sqrt(np.convolve(a ** 2, np.ones(j) / j, 'same'))
    v = np.flatnonzero(e > .012 * max(1e-6, e.max() / .3))
    a = a[max(0, v[0] - int(sr * .03)):v[-1] + int(sr * .07)].copy()
    n = int(sr * .012)
    a[:n] *= np.linspace(0, 1, n)
    a[-n:] *= np.linspace(1, 0, n)
    fala = np.abs(a) > .02
    return np.clip(a * min(.11 / max(1e-6, np.sqrt((a[fala] ** 2).mean())), .95 / np.abs(a).max()), -1, 1)


def main():
    import soundfile as sf
    from kokoro_onnx import Kokoro
    lista = json.loads(Path(sys.argv[1]).read_text(encoding='utf8'))
    m = Path(sys.argv[2])
    k = Kokoro(str(m / 'kokoro-v1.0.onnx'), str(m / 'voices-v1.0.bin'))
    SITE.mkdir(exist_ok=True)
    for i, (h, t) in enumerate(lista):
        f = SITE / f'{h}.mp3'
        if f.exists() and '--tudo' not in sys.argv:
            continue
        a, sr = k.create(fonemas(k.tokenizer, t), VOZ, speed=ritmo(t), is_phonemes=True)
        sf.write('/tmp/fala.wav', apara(a, sr), sr)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/fala.wav', '-ac', '1', '-b:a', '48k', '-map_metadata', '-1', str(f)], check=True)
        if i % 50 == 0:
            print(i, len(lista), flush=True)
    # frases do treino são sorteadas: um áudio fora desta lista ainda pode ser usado. Só apaga com --limpa.
    if '--limpa' in sys.argv:
        for f in SITE.glob('*.mp3'):
            if f.stem not in {h for h, _ in lista}:
                f.unlink()
    vivos = {f.stem for f in SITE.glob('*.mp3')}
    (SITE / 'lista.js').write_text('// Gerado por ferramentas/voz.py. Frases que têm áudio gravado.\nwindow.VOZES=new Set("' + ' '.join(sorted(vivos)) + '".split(" "));\n', encoding='utf8')
    print('pronto', len(vivos))


if __name__ == '__main__':
    main()
