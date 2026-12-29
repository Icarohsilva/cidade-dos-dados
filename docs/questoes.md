# Como escrever e conferir questões

Uma questão errada me prejudica mais do que uma questão a menos.

- Estilo FGV: caso prático, 5 alternativas plausíveis e de tamanho parecido, uma só correta. Varie a posição da certa e inclua comandos invertidos ("exceto", "incorreta").
- Todo item tem: ID do tópico, dificuldade, explicação por alternativa, fonte com link e origem ("inédita" ou "prova X, questão Y").
- **Nunca** diga que uma questão é da FGV se não a leu na prova oficial. Se usar questão real, confira com o gabarito definitivo do mesmo tipo de caderno.
- Contas, SQL e Python: execute o código para confirmar a resposta antes de publicar.
- Lei: confira o texto atual no planalto.gov.br. A Lei 8.429 mudou muito em 2021. Súmulas e jurisprudência dominante também podem cair.
- Se não conseguiu confirmar, não publique o item. Me diga o que ficou de fora.
- **Provas reservadas:** Dataprev 2026 (Inteligência da Informação) e CVM 2024 (Perfil 7) são os simulados das semanas 12 e 13. Ninguém usa questão delas em treino nem comenta o conteúdo comigo antes disso.

## Como produzir um pacote (comando "pacote SXX")

1. Veja em `mapa-do-edital.md` o foco da semana e os tópicos. Divida os grandes em subtópicos.
2. Pesquise fontes oficiais: planalto.gov.br para leis, documentação oficial para SQL, Python, R e Spark, provas da FGV para o estilo.
3. Para cada subtópico, proponha primeiro **a ação que ensina**. Se tirar todo o texto, a ação ainda precisa ensinar a ideia. Depois escreva as questões.
4. Verifique cada item: execute contas, SQL e Python; confira a lei no texto atual.
5. Segunda passada como revisor: resolva cada questão sem olhar o gabarito.
6. Salve em `pacotes/pacote-SXX.json`, no formato de `contrato-de-conteudo.md`.

**Pacote S01** é pequeno, com cerca de 20 itens: HAVING e DISTINCT, crase, e inglês com ordens curtas e vocabulário de dados.
