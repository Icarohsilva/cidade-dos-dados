# Como atualizar a Cidade dos Dados

Guia curto para o Claude. Leia este arquivo primeiro e **só** os outros que a tarefa pede.

## Mapa dos arquivos

| Arquivo | O que tem | Quando mexer |
|---|---|---|
| `site/js/hoje.js` | Missões, título, novidade e edital do dia | Todo dia |
| `site/js/plano.js` | Semanas, disciplinas, `FASES`, `OBRA_DIA` | Quando uma fase nasce ou o edital muda |
| `site/js/fase-<id>.js` | O mundo e as ações de uma fase | Ao construir a fase |
| `site/js/questoes-<id>.js` | Tabelas e questões da fase | Ao importar um pacote |
| `site/js/novidades.js` | Eventos do dia e visuais | Quando quiser uma surpresa nova |
| `site/js/treino.js` | Geradores de questão sem fim (`M.GERA`) | Quando o tema permitir gerar |
| `site/js/motor.js`, `arena.js`, `bancada.js`, `progresso.js`, `inicio.js` | A base do jogo | Só para corrigir erro ou somar recurso |

## Fase nova

1. Copie `docs/fase-modelo.js` para `site/js/fase-<id>.js`.
2. Crie `site/js/questoes-<id>.js`, no formato de `site/js/questoes-e1.js`, com `fase:'<id>'` em cada questão. O chefe precisa de pelo menos 7 questões da fase.
3. Em `site/js/plano.js`, some uma linha em `FASES` com `id`, `disc`, `nome`, `poderes` (número) e `arq`.
4. Em `site/index.html`, some `<script src="js/questoes-<id>.js"></script>` depois de `questoes-e1.js`. Só isso.
5. A fase pode nascer com 1 poder e ganhar outro a cada dia. Aumente `FASE.poderes` e o número em `FASES` juntos.

## Questão

Campos: `id`, `fase`, `tema`, `tab` (nomes em `TABELAS`), `codigo`, `p`, `alt` (5), `c` (índice da certa), `porque` (5), `fixa:1` quando as opções são números em ordem.
Campo `mao`, para o "Fazer na mão": `{t:'filtro',tab,op:'AND'|'OR',c:[{txt,col,f}]}`, `{t:'par',e,ek,en,d,dk,dv,tipo:'LEFT'|'INNER'}` ou `{t:'grupo',tab,col,ord,tira}`. Método novo: some em `site/js/bancada.js`.

## Voz do Bip

As falas são áudios gravados (Kokoro, voz Dora), em `site/voz/`, uma frase por arquivo. Frase nova sem áudio sai na voz do navegador, e o `npm run teste` avisa quais faltam.

- Mudou ou criou fala, questão ou explicação: siga o topo de `ferramentas/voz.py`. Ele grava só o que falta (cerca de 1,5 segundo por frase).
- Texto montado na hora (com nome ou número) entra em `montadas()`, em `testes/falas.mjs`.
- Pronúncia errada: ajuste `TROCAS` ou `INGLES` no gerador. Nunca mude o texto da tela por causa da voz.
- Sem acesso ao modelo na sessão? Publique assim mesmo e anote em `ESTADO.md`.

## Celular e aplicativo

- Todo ajuste de tela pequena ou de toque fica em `site/css/celular.css` e `site/js/celular.js`. O `index.html` cuida do computador.
- Peça nova na tela do jogo (`#hud`)? Some em `cruza()`, em `testes/celular.mjs`: ele falha se algo fica em cima de outra coisa, em pé ou deitado.
- Texto que cita tecla: some a versão de toque em `M.toqueTexto`, em `motor.js`. "(E)", "(B)" e "(Esc)" somem sozinhos dos botões no celular.
- Fase nova: paredes criadas com `solido()` já desviam a câmera.
- O jogo é instalável e abre sem internet (`site/sw.js`). Página e código vêm da rede primeiro, então publicar basta. Bibliotecas ficam em `site/lib/` (three e sql.js, MIT; Baloo 2, OFL).

## Nunca

- Mudar ou reaproveitar `id` de questão ou de fase.
- Apagar ou renomear campos do progresso (`cidade-dos-dados-v1`, no navegador): `fase`, `f`, `q`, `tr`, `d`, `hat`, `z`, `ts`, `v`.
- Enviar para a `main` sem `npm run teste` passar.

## Testar

- `npm run questoes`: formato, IDs, gabarito e SQL executado. Segundos.
- `npm run teste`: isso e mais o robô, que joga a fase de SQL inteira e abre todas as fases. Cerca de 1 a 3 minutos.
- Fase nova ganha um trecho no `testes/robo.mjs`, jogando os poderes dela de verdade.
- O robô tira foto de cada fase em `testes/fotos/`. Olhe antes de enviar.
- Navegador já instalado em outro lugar? Use `CHROME=/caminho npm run teste`.

O envio para a `main` testa de novo e publica. Se o teste falhar, **a versão antiga continua no ar**.
