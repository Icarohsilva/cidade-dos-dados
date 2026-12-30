# Estado do projeto

O bilhete de um Claude para o outro. Leia no começo, atualize ao começar uma etapa e ao terminar.

## Fazendo agora

Pedido em 30/12: explicação "Do zero", para quem não entendeu nada.

- [ ] Jeito novo no professor, "Do zero": cena concreta, depois a letra, depois o símbolo, depois um caso real
- [ ] Aparece sozinho quando o mesmo assunto dá errado várias vezes
- [ ] Conteúdo: lógica e estatística primeiro, depois os outros assuntos
- [ ] Testes, vozes, publicação e diário

**Avisos para o próximo:** todo tema novo precisa de frases e de um caso guardado para a prova de domingo ("Prova de domingo", em `docs/COMO-ATUALIZAR.md`), senão o teste falha. fala nova funciona sem áudio, e é gravada depois ("Voz do Bip", em `docs/COMO-ATUALIZAR.md`). Peça nova na tela passa por `testes/celular.mjs`. Nas contas sorteadas de estatística, a pergunta sai na voz do navegador: são combinações demais para gravar.

## Próximo passo

Obra de 31/12: português, o trilho da crase (G1.14). Fase nova, questões novas e regra conferida em fonte. Ainda não existe pacote em `pacotes/`.

## Fila

1. Pacote S01: crase (31/12), inglês com ordens curtas (01/01).
2. Mais lacunas, uma fase por vez: distribuições e inferência (E4.02 e E4.03), legislação (G4), machine learning (E6), engenharia (E3).
3. Mais questões por assunto: são 84 (10 só para a prova de domingo), e boa parte tem texto médio ou longo (degraus 3 a 5).
4. Cobertura: 4 dos 117 tópicos do edital começados, nenhum completo. Até 03/01 deviam ser 7 (faltam G1.14 crase, G2.02 inglês e G3.12 estatística básica, que já é ensinada na fase `e4-media` mas não tem questão com esse ID). Prova do mês, com 45 questões e relógio. Primeira no fim de janeiro.
5. Pacote S02, antes de 04/01.
6. Depois: laboratórios de engenharia (E3), BI (E5) e ML (E6), nas semanas deles. Missão que mistura tudo só quando E3 e E5 existirem. Veja `docs/auditoria.md`.

## Últimas novidades usadas (não repetir o tipo por 7 dias)

- 30/12: segredo escondido e bicho que segue o jogador (capivara, na fase `e1-grupos`).
- 29/12: treino infinito, evento do dia, visuais por tempo de estudo, bancada com mini banco, fase de estatística, professor que troca de jeito, fases de probabilidade e lógica.

## Diário (os 10 últimos, o mais novo em cima)

- 30/12: fase `e1-grupos`, DISTINCT e HAVING, com 8 aulas, treino, bancada, 12 questões e falas gravadas. A página da FGV não abriu na sessão; busca de notícia sem retificação. Em sessão com navegador já instalado, use `CHROME=/caminho`.
- 29/12: prova da semana no domingo (primeira em 03/01), com I/II/III, V ou F, casos guardados, contas novas e relógio de 200 segundos por questão. Aba Edital com os 117 tópicos. Sábado virou reforço dos erros.
- 29/12: fases de Probabilidade (`e4-prob`) e Lógica (`g3-logica`), com 24 aulas, treino, tabela-verdade na bancada e peças prontas em `pecas.js`. De 31 para 64 questões.
- 29/12: login (apelido e senha), progresso por conta e ranking da semana. Falta ligar o login do Google no painel do Supabase; o botão aparece sozinho. Ver "Conta e ranking" em `docs/COMO-ATUALIZAR.md`.
- 29/12: evolução do ensino. Certeza, dúvida ou chute; domínio por assunto; Bip explica de 5 jeitos (tecla N) e cria desafio novo; fase `e4-media`; escada de leitura; de 12 para 31 questões. Auditoria em `docs/auditoria.md`.
- 29/12: celular refeito (em pé e deitado), câmera que gira 360 graus com dedo ou mouse, jogo instalável e que abre sem internet.
- 29/12: voz do Bip gravada (Kokoro, Dora), igual em todo navegador, em `site/voz/`. Fala nova: ver "Voz do Bip" em `docs/COMO-ATUALIZAR.md`. Ícone do navegador em `site/icone.svg`.
- 29/12: voz do Bip. No site, o jogo escolhe a melhor voz feminina pt-BR do navegador (`M.escolheVoz`). A mais natural é a Francisca, no Edge.
- 29/12: jogo criado. Fase E1 SQL básico completa, progresso, testes e publicação automática.
