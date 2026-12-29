# Contrato de conteúdo: Cidade dos Dados

Os pacotes ficam em `pacotes/`. Um Claude escreve o pacote e o mesmo Claude, ou o outro, usa uma parte por dia. Se o formato precisar mudar, mude aqui e aumente a versão.

**Versão do formato:** 1

O jogo é 3D, de ação: https://icarohsilva.github.io/cidade-dos-dados/. O personagem corre, pula, carrega caixas e puxa alavancas. As questões aparecem no chefe, na revisão e nas provas.

## O pacote

- O primeiro é `pacote-S01.json`, menor, só para quarta, quinta e sexta da primeira semana.
- Depois, um arquivo por semana do plano: `pacote-S02.json`, `pacote-S03.json`... Simulados: `simulado-1.json`.
- Tamanho: cerca de 45 itens, somando o foco da semana, o bloco de português (G1) e o de inglês (G2).
- Todo subtópico tem o campo `dia`: `seg`, `ter`, `qua` (um poder por dia), `qui` (questões do chefe, pelo menos 7), `sex` (português e inglês). Sábado e domingo não recebem conteúdo novo.
- Todo tema novo traz também o material da prova de domingo: 5 ou 6 afirmativas verdadeiras e falsas, com o porquê e a conferência, e pelo menos 1 caso guardado, em outra situação. Formato em `docs/COMO-ATUALIZAR.md`, "Prova de domingo".
- Todo subtópico tem pelo menos 3 itens, e pelo menos 1 deles é de mexer (qualquer tipo que não seja `multipla`).

## IDs

- Subtópico: ID do mapa do edital, com letra se for dividido. Exemplo: `E4.01a`.
- Item: subtópico + número de 3 dígitos. Exemplo: `E4.01a-001`.
- Um ID publicado nunca muda nem é reaproveitado. Item ruim ganha `"ativo": false` e o substituto ganha número novo.
- `E1.08a`, `E1.08b` e `E1.08c` (SELECT e filtros, agregação, JOIN) já estão no jogo.

## Tipos de item

| Tipo | O que o jogador faz | Campo `dados` |
|---|---|---|
| `multipla` | Escolhe 1 de 5 | `alternativas`: 5 objetos com `letra`, `texto`, `porque`; `correta`: letra |
| `ordenar` | Põe em ordem | `passos`: lista já na ordem certa |
| `classificar` | Arrasta para o grupo certo | `grupos`: lista; `cartoes`: objetos com `texto` e `grupo` |
| `parear` | Liga pares | `pares`: objetos com `a` e `b` |
| `achar_erro` | Aponta a linha errada | `linhas`: lista; `linha_errada`: número, começando em 1; `correcao`: texto |
| `simulador` | Faz uma ação no mundo 3D que é o próprio conceito | `ideia`, `acao`, `reage_certo`, `reage_errado`, `fala_bip` (até 15 palavras): em texto, para quem for construir a fase |

## Exemplo

```json
{
  "formato": 1,
  "pacote": "S03",
  "gerado_em": "2026-12-30",
  "subtopicos": [
    {
      "id": "E4.01a",
      "dia": "seg",
      "titulo": "Média, mediana e valores extremos",
      "ideia_central": "A média é puxada por valores extremos; a mediana quase não se mexe.",
      "exemplo_resolvido": "Tempos de resposta de uma API: 100, 110, 120, 130 e 2000 ms. Média: 492 ms. Mediana: 120 ms. A mediana descreve melhor a resposta típica.",
      "sugestao_visual": "Pontos numa régua. Ao arrastar o maior ponto, a média anda e a mediana fica parada."
    }
  ],
  "itens": [
    {
      "id": "E4.01a-001",
      "subtopico": "E4.01a",
      "tipo": "multipla",
      "dificuldade": 2,
      "enunciado": "Uma API registrou os tempos de resposta 100, 110, 120, 130 e 2000 ms. Se o maior valor for corrigido para 140 ms, é correto afirmar que:",
      "dados": {
        "alternativas": [
          {"letra": "A", "texto": "a média e a mediana diminuem.", "porque": "A mediana continua 120 ms, pois o valor central não muda."},
          {"letra": "B", "texto": "a média diminui e a mediana não se altera.", "porque": "A média cai de 492 para 120 ms e a mediana segue em 120 ms."},
          {"letra": "C", "texto": "a mediana diminui e a média não se altera.", "porque": "É o contrário: a soma muda, o valor central não."},
          {"letra": "D", "texto": "a média e a mediana não se alteram.", "porque": "A soma cai de 2460 para 600, então a média muda."},
          {"letra": "E", "texto": "a média diminui e a mediana aumenta.", "porque": "A média diminui mesmo, mas a mediana permanece em 120 ms."}
        ],
        "correta": "B"
      },
      "fonte": "Edital 01/2026, tópico E4.01; conta conferida em Python",
      "origem": "inedita",
      "verificado": "calculo",
      "ativo": true
    }
  ]
}
```

- `nv` (opcional): degrau de leitura, de 1 a 5. Do 3 em diante, separe `ctx` (o caso) e `enunciado` (o comando). `par` (opcional): grupo de assuntos parecidos.
- `dificuldade`: 1 (reconhecer), 2 (aplicar), 3 (combinar ideias).
- `origem`: `inedita` ou `prova: nome, ano, questão N`.
- `fonte`: página oficial, lei ou documentação, com link sempre que houver.
- `verificado`: `calculo`, `codigo`, `lei` ou `fonte`. Sem verificação, o item não entra no pacote.
- Nos tipos sem `alternativas`, use o campo `explicacao` no item.
- Questão de conta, tabela ou código leva o campo `mao`: a lista de passos para resolver no papel, em até 5 passos curtos.

## Checagem antes de salvar o pacote e antes de usar

1. O JSON abre sem erro e `formato` é igual à versão deste arquivo.
2. Nenhum ID repetido, inclusive contra pacotes anteriores.
3. Toda `multipla` tem 5 alternativas, uma correta e um `porque` em cada uma.
4. As respostas corretas estão espalhadas entre A e E.
5. Todo subtópico tem 3 itens ou mais, com 1 de mexer.
6. Quem usa o pacote resolve cada questão **sem olhar o gabarito**. Se a resposta divergir, investigue com fonte antes de usar.
