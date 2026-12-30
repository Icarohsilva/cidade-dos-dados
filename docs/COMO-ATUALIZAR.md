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
| `site/js/aulas.js` | Os 4 jeitos de explicar cada tema (`AULAS`) | Todo tema novo ganha os seus |
| `site/js/zero.js` | A explicação "Do zero" de cada tema (`ZERO`): cena, mudança, apelido (símbolo), regra e caso real | Todo tema novo ganha a sua. O teste falha sem ela |
| `site/js/dominio.js`, `professor.js`, `laboratorio.js` | Medição, escolha do jeito e peças que se mexem | Só para corrigir ou criar peça nova |
| `site/js/prova.js`, `frases.js`, `questoes-prova.js` | A prova de domingo | Todo tema novo traz frases e um caso guardado |
| `site/js/edital.js` | Os 117 tópicos e a semana de cada um | Quando um tópico fica completo ou muda de semana |
| `site/js/pecas.js` | Alavanca, muro com portas e alvo da tecla E, prontos | Ao construir a fase |
| `site/js/motor.js`, `arena.js`, `bancada.js`, `progresso.js`, `inicio.js` | A base do jogo | Só para corrigir erro ou somar recurso |

## Fase nova

1. Copie `docs/fase-modelo.js` para `site/js/fase-<id>.js`.
2. Crie `site/js/questoes-<id>.js`, no formato de `site/js/questoes-e1.js`, com `fase:'<id>'` em cada questão. O chefe precisa de pelo menos 7 questões da fase.
3. Em `site/js/plano.js`, some uma linha em `FASES` com `id`, `disc`, `nome`, `poderes` (número) e `arq`.
4. Em `site/index.html`, some `<script src="js/questoes-<id>.js"></script>` depois de `questoes-g3-logica.js`. Só isso.
   Em `FASE`, preencha `temas`: o tema de cada poder. É ele que a tecla N explica.
5. A fase pode nascer com 1 poder e ganhar outro a cada dia. Aumente `FASE.poderes` e o número em `FASES` juntos.

## Questão

Campos: `id`, `fase`, `tema`, `tab` (nomes em `TABELAS`), `codigo`, `p`, `alt` (5), `c` (índice da certa), `porque` (5), `fixa:1` quando as opções são números em ordem.
Campo `mao`, para o "Fazer na mão": `{t:'filtro',tab,op:'AND'|'OR',c:[{txt,col,f}]}`, `{t:'par',e,ek,en,d,dk,dv,tipo:'LEFT'|'INNER'}` ou `{t:'grupo',tab,col,ord,tira}`. O `grupo` aceita também `col2` (junta duas colunas, para o DISTINCT), `corta:{txt,f}` (WHERE por conta: `f` diz quem sai) e `tem:{txt,f}` (HAVING: `f` recebe a contagem e diz quem fica). Conta: `{t:'conta',k:'media'|'mediana'|'moda'|'dp',v:[...]}` ou `{t:'conta',passos:[{q,r,d}],rec:[3 passos]}`, em que `r` é o número certo e `d` a dica. Serve para probabilidade, juros e o que mais tiver conta. Tabela-verdade: `{t:'verdade',c:[['P e Q',(p,q)=>p&&q],...],fim}`. Método novo: some em `site/js/bancada.js`.

Campos de aprendizagem:
- `nv`: degrau de leitura, de 1 a 5. A partir do 3, o caso vai em `ctx` e o comando em `p`.
- `par`: grupo de assuntos fáceis de confundir (lista em `PARES`, em `dominio.js`).
- `dif`, `fonte`, `orig`: dificuldade, link e origem.
- Fora do SQL, a conferência automática é obrigatória: `calc` (expressão que dá a resposta certa) ou `vf` (5 expressões, uma por alternativa), com os dados em `vars`. Em SQL: `sql`, `vfsql` ou `filtros`. Vale em qualquer fase. Em lógica, `vf` usa `sempre`, `sempre3`, `igual`, `nega` e `negaT`, que testam todos os casos.

## Tema novo

0. A explicação `ZERO[tema]`, em `site/js/zero.js`. Escreva para quem nunca viu o assunto: história concreta primeiro, letra e símbolo só depois, caso real por último. A opção certa é a primeira da lista. Conta tem conferência em `k` ou `k0`. Aparece sozinha com 2 erros nas 5 últimas respostas, ou no segundo "não entendi".
1. Quatro jeitos em `AULAS[tema]`: `demo`, `simples`, `dia`, `empresa`. Cada um pede uma **ação**, e `ok` diz quando ela foi feita. Não pode começar pronto.
2. Um gerador em `M.GERA[tema]`, com o campo `mao`. Sem gerador não há desafio depois da aula.
3. O material da prova de domingo, abaixo.

## Prova de domingo

`site/js/prova.js` monta a prova sozinho, com todo assunto já estudado: 10 a 20 questões, 200 segundos cada (o ritmo de 90 questões em 5 horas). Abre no domingo e aceita atraso até quarta. Vale só a primeira nota da semana, em `save.pv`. Dá para parar e continuar no mesmo aparelho.

Cada tema precisa de:
- **Frases** em `site/js/frases.js`: 4 ou mais, verdadeiras e falsas, cada uma com o porquê e uma conferência que o teste executa. Viram questões de "I, II e III" e de "V ou F". O tema também entra em um grupo de `GRUPOS`.
- **Casos guardados** em `site/js/questoes-prova.js`, com `prova:1`. Não aparecem no chefe nem no treino antes da prova.

Estilo da FGV, sem copiar questão. As provas reservadas do `CLAUDE.md` continuam fechadas.

## Cobertura do edital

`site/js/edital.js` lista os 117 tópicos do Anexo I e a semana de cada um. O teste falha se algum sumir. Um tópico fica "começado" sozinho, quando nasce a primeira questão com o ID dele. Só ponha em `EDITAL_COMPLETO` quando **tudo** o que o edital lista no tópico estiver no jogo.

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

Peças do laboratório (`lab.w`): `regua`, `filtro`, `juncao`, `pilha`, `urna` (chance), `grade` (condicional), `portoes` (em sequência) e `logica` (vira P e Q).
## Conta e ranking

- Login e ranking usam o Supabase, projeto `imagem-acao-online`, **dividido com outros jogos do Icaro**. Só mexa no esquema `cidade`, nas funções `public.cdd_*` e na função `cidade-entrar`. O resto não é deste jogo.
- `servidor/banco.sql` e `servidor/entrar/index.ts` são a cópia do que está no ar. Mudou lá, mude aqui.
- `site/js/conta.js`: sem conta, vale a chave `cidade-dos-dados-v1` no navegador; com conta, `cidade-dos-dados-v1:<id>` mais a cópia na nuvem. As duas se juntam com `M.junta`: campo novo no progresso precisa entrar nela.
- A chave `sb_publishable_` é pública. A chave de serviço nunca entra no repositório.
- Ranking: os pontos saem do diário (`save.d`), calculados no banco, em `cdd_ranking`.
- `testes/conta.mjs` usa um servidor de mentira. Nunca teste no banco real com dados inventados.

## Nunca

- Mudar ou reaproveitar `id` de questão ou de fase.
- Apagar ou renomear campos do progresso (`cidade-dos-dados-v1`, no navegador): `fase`, `f`, `q`, `tr`, `d`, `hat`, `z`, `ts`, `v`, `dm` (domínio), `pv` (provas de domingo), `lei` (leitura), `cfg` (voz).
- Enviar para a `main` sem `npm run teste` passar.

## Testar

- `npm run questoes`: formato, IDs, gabarito e SQL executado. Segundos.
- `npm run teste`: isso e mais o robô, que joga a fase de SQL inteira e abre todas as fases. Cerca de 1 a 3 minutos.
- Fase nova ganha um trecho no `testes/robo.mjs`, jogando os poderes dela de verdade.
- O robô tira foto de cada fase em `testes/fotos/`. Olhe antes de enviar.
- Navegador já instalado em outro lugar? Use `CHROME=/caminho npm run teste`.

O envio para a `main` testa de novo e publica. Se o teste falhar, **a versão antiga continua no ar**.
