# Auditoria do ensino (29/12/2026)

O que havia de verdade no código e no jogo rodando, comparado com o pedido de evolução. A coluna "Antes" é o estado encontrado; "Agora" é o que mudou nesta entrega.

| Melhoria | Antes | Agora |
|---|---|---|
| A. Professor adaptativo | Parcial: dizia por que a letra estava errada e seguia | Feito: 5 jeitos de explicar, troca sozinho, tecla N, desafio novo depois |
| B. Laboratórios | Parcial: fase de SQL e mini banco | Parcial: SQL, estatística descritiva, probabilidade e lógica. Faltam engenharia, ML e BI |
| C. Explicação progressiva | Parcial: ação, nome técnico, chefe | Feito para SQL e estatística, com caso aplicado e texto de prova |
| D. Domínio | Não existia: só porcentagem acumulada | Feito: certeza, ajuda, tempo, dias e situações diferentes |
| E. Revisão inteligente | Parcial: intervalos prontos, sem confiança nem prioridade | Feito: dúvida e chute pesam, fraco vem antes, parecidos lado a lado |
| F. Escada de leitura | Não existia: maior enunciado com 15 palavras | Feito: 5 degraus. São 29 questões nos degraus 3 a 5 |
| G. Passo a passo | Parcial: só SQL | Parcial: SQL, conta, probabilidade e tabela-verdade. Faltam programação e leitura de gráfico |
| H. Missão que mistura tudo | Não existia | Não existe. Só faz sentido com E3 e E5 prontos |
| I. Acessibilidade | Parcial: voz, repetir e legenda | Velocidade da voz e repetir demonstração. Legenda por frase, não por palavra |

## Problemas encontrados

1. **Chute subia de nível.** Todo acerto valia igual na revisão. Corrigido.
2. **Lutar de novo no mesmo dia inflava a revisão.** Agora acerto adiantado não sobe nível.
3. **Erro antigo pesava para sempre**, porque o ponto fraco era a porcentagem da vida toda. Agora o recente pesa mais.
4. **O treino só ficava mais difícil**, mesmo errando 10 seguidas. Agora também desce.
5. **O jogo tinha 12 questões no total.** A "Prova da semana", de 10, repetia quase tudo. Agora são 64, em 4 fases.
6. **Prova da semana e treino só apareciam na fase atual.** Agora aparecem se qualquer fase foi concluída, e só com assunto já visto.
7. **Tudo o que passava de 10/04 caía no próprio dia 10/04.** Agora se espalha de 01/04 a 10/04.

## As 5 de maior impacto

| # | Melhoria | Esforço | Situação |
|---|---|---|---|
| 1 | Confiança e domínio por assunto (base de todo o resto) | médio | feito |
| 2 | Professor que troca de jeito e confere com desafio novo | médio | feito |
| 3 | Fase de estatística, a maior lacuna: 10 questões na prova | grande | feito: média, mediana, moda e desvio |
| 4 | Escada de leitura até o estilo da prova | médio | mecânica feita, falta volume |
| 5 | Mais questões conferidas por assunto | grande, contínuo | em andamento |

## O que foi recusado ou adiado, e por quê

- **IA conversando ao vivo no Bip:** o site é público e estático, e a chave ficaria exposta. A escolha do jeito usa o histórico de acertos.
- **Tempo de resposta mudando a nota:** é guardado, mas não pune. Ler devagar é parte do treino.
- **Missão completa de dados (H):** adiada. Misturar assunto que ainda não foi ensinado só gera chute.

## Limite honesto

O robô prova que as mecânicas funcionam e que as contas estão certas. Se elas **ensinam**, só o uso diz: olhe se o assunto chega a "Dominado" em dias diferentes e se você acerta os degraus 4 e 5 sem ajuda.
