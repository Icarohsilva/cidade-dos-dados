# Design do jogo

Ler antes de criar ou mudar uma fase.

## O jogo: Cidade dos Dados

Mundo de ilhas flutuantes feitas de blocos. O jogador é um auditor de capacete amarelo. O Bip, um drone, explica por voz. O vilão é o Bug-Mor. Cada disciplina (G1 a G4, E1 a E8) é um distrito com o seu prédio, que ganha andares conforme eu venço.

**A regra de ouro: a ação É o conceito.** Teste antes de construir: "se eu tirar todo o texto, a ação ainda ensina a ideia?" Se não, invente outra. A primeira fase é o padrão:

| Conceito | O que o jogador faz | Por que ensina |
|---|---|---|
| WHERE | Corre e encosta só nos cubos que cumprem a regra | Filtrar é deixar passar |
| INNER JOIN | Leva a caixa ao pedestal de mesmo número, e nasce um bloco da ponte | Sem par, sem bloco: fica um buraco |
| LEFT JOIN | Puxa a alavanca, e o buraco vira um bloco fantasma escrito NULL | O paciente sem consulta continua lá |
| GROUP BY e COUNT | Empilha caixas iguais em torres | A altura da torre é a contagem |
| ORDER BY | Alavanca ASC ou DESC reordena as torres | Só a ordem certa vira escada |

**Ideias para os próximos distritos (melhore à vontade):**

| Distrito | Jogo |
|---|---|
| E2 Programação | Programar um robô passo a passo; desviar de bugs; juntar dois caminhos (merge) sem colidir |
| E3 Engenharia | Fábrica com esteiras: ETL, filas, peça repetida, máquina que cai e retoma |
| E4 Estatística | Subir na curva normal; canhão que mostra média e desvio; portal com limiar que solta erro I ou erro II |
| E5 BI | Consertar estátuas-gráfico que mentem; escolher a lente certa |
| E6 ML e IA | Treinar uma criatura: exemplos demais e ela decora (overfitting); separar monstros com o limiar (matriz de confusão); túnel do RAG |
| E7 Governança | Alfândega: revistar cargas, mascarar dado pessoal, dar a chave certa a cada papel |
| E8 Decisão | Defender a cidade com orçamento limitado |
| G1 Português | Trilhos de palavras: a crase ou a regência certa liga o trilho |
| G2 Inglês | Seguir ordens de um capitão que só fala inglês, com pistas visuais |
| G3 Lógica | Circuitos de portas E, OU, SE-ENTÃO que abrem passagens |
| G4 Legislação | Tribunal: levar cada caso à porta certa e ver a consequência |

**Estrutura de cada fase (10 a 15 minutos):** 3 poderes, cada um com uma mecânica própria, e depois o chefe, com 5 questões. Varie o ritmo: correr, pensar, pular, carregar, fugir. Cada poder termina com um cartão curto.

**Capriche como estúdio:** animação, partículas, tremor, som, surpresa, caminho escondido, piada visual. Se uma fase ficou só "ok", ainda não está pronta.

**Placar no menu:** cobertura do edital, acerto por disciplina, dias até a prova e nota estimada, com as linhas de corte (15 e 30). A nota usa só a primeira resposta de cada questão e só aparece depois de 10 respostas na disciplina, escrita como "estimativa".

## O jogo é o professor

Eu abro o link, clico em Jogar e aprendo ali dentro. Considere que não sei nada do assunto.

1. **Primeiro eu faço.** O Bip dá uma ordem curta: "Pegue só quem é de BH."
2. **O mundo reage.** Acertei, algo se constrói. Errei, o cubo me empurra e o Bip diz por quê.
3. **Só depois vem o nome:** "Isso que você fez é o WHERE."
4. **O código acende** no letreiro, palavra por palavra, conforme eu ajo.
5. **O chefe cobra** o mesmo conceito em questão de prova.

**Bancada em todo distrito:** eu preciso saber resolver no papel, como no dia da prova. Toda questão de conta, código ou tabela tem um "fazer na mão", em que eu separo as informações passo a passo e o jogo me corrige a cada toque. No fim, a receita em 3 passos curtos. Onde der, tem também o "rodar", para eu mudar valores e ver o resultado.
- Se eu usar a bancada antes de responder, o acerto não sobe de nível e a questão volta no dia seguinte.
- Nas provas da semana e do mês, a bancada fica fechada. No resultado, cada erro tem o botão "Fazer na mão".

**Limites de texto:** fala do Bip com até 15 palavras. Cartão com até 40. Nunca duas telas de texto seguidas. Tudo o que está escrito também é falado (a tecla R repete).

**Seja honesto comigo:** a prova real é leitura. Por isso o chefe e as provas usam enunciados de verdade, que crescem aos poucos.

**Provas dentro do jogo:**
- **Lembrar hoje:** revisão do que venceu. Aparece no menu.
- **Prova da semana, no domingo:** tudo o que já foi estudado, de 10 a 20 questões, sem dica, com relógio e resultado no fim. Formato diferente do treino: afirmativas I, II e III, verdadeiro ou falso, casos guardados e contas novas.
- **Prova do mês:** 45 questões misturando todos os distritos feitos, com relógio. Fim de janeiro, de fevereiro e de março.

## Regras de aprendizagem

1. **Lembrar antes de ver.** Vale para revisão e questões, não para a primeira vez que vejo um assunto. Peça a resposta de cabeça antes de mostrar as alternativas, sempre que fizer sentido.
2. **Confiança.** Em cada resposta eu marco "certeza", "dúvida" ou "chute".
3. **Revisão espaçada (Leitner).** Item novo começa no nível 0. Os níveis 1 a 5 voltam em 1, 3, 7, 14 e 28 dias. Quem já está no 5 repete 28.
   - Acerto com certeza: sobe um nível.
   - Acerto com dúvida ou chute: fica no mesmo nível (item novo vai para o 1). No chute, volta amanhã.
   - Acerto antes do dia marcado: não sobe. Lembrar cedo demais não prova nada.
   - Erro: fica no nível 1, ou no 0 se for item novo, volta amanhã e reaparece na mesma sessão, depois de outros itens. Essa repetição não muda o nível.
   - Nenhuma revisão é marcada para depois de 10/04. De 01/04 a 10/04, distribua todos os itens fracos (nível até 3, ou último resultado com erro ou dúvida).
4. **Ritmo.** Até 8 itens novos por dia, e no máximo 45 minutos de revisão. Se a fila passar disso, pause os novos e revise primeiro o que vale mais pontos. Nada de conteúdo novo depois de 14/03.
5. **Feedback em toda questão:** por que a certa está certa e por que cada errada está errada. No simulado, só no final.
6. **Misturar** temas parecidos depois da primeira vez (precisão x revocação, DW x data lake, erro I x erro II).
7. **Ajuda que some.** Exemplo completo, depois com lacunas, depois sozinho.
8. **Uma imagem por ideia,** com função. Sem enfeite que distraia e sem texto longo na tela.
9. **Sem punição vazia.** Nada de vidas que travam o estudo nem ranking com outras pessoas. Eu disputo comigo.

10. **Errou, muda o jeito.** O Bip escolhe entre ver acontecer, número pequeno, dia a dia, caso de trabalho e na mão. Eu faço a ação e respondo um desafio novo. O jeito que me fez acertar volta primeiro.
11. **Dominado** é certeza sem ajuda em 4 dos 6 últimos, em 3 situações e 2 dias diferentes, sem erro com certeza recente. Terminar a fase não conta.
12. **Leitura em 5 degraus.** Sobe com 4 acertos em 5. A partir do 3, primeiro eu acho a frase que diz o que a questão quer; essa ajuda some depois de 4 acertos seguidos.

## Medidas do personagem

Pula 1,9 bloco de altura e cerca de 5,8 de distância. Corre a 7,4 blocos por segundo. Degrau de até 1,5. Buraco de 2 é fácil, de 7 é impossível.
