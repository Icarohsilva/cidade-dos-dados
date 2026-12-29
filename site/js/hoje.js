// O DIA DE HOJE. É o arquivo que o Claude troca a cada "hoje". Pequeno de propósito.
// ir: revisao | treino | treino:TEMA | prova | chefe | banco | mao:ID | leitura | aula:TEMA | fase:ID | fora
window.HOJE={
 data:'2026-12-29',
 titulo:'Dominar o JOIN e estrear a Estatística',
 novidade:'Dois distritos novos: Probabilidade (fraude e alarme) e Lógica (baterias, crachás e fusíveis). Distrito da Estatística (média, mediana e desvio). Errou? O Bip mostra de outro jeito e cria um desafio novo. Não entendeu? Tecla N.',
 missoes:[
  {id:'a',min:30,t:'Refaça na mão o LEFT JOIN que você errou no chefe',ir:'mao:E1.08c-102'},
  {id:'b',min:30,t:'Treino infinito de JOIN: 2 rodadas',ir:'treino:JOIN'},
  {id:'c',min:30,t:'Mini banco: rode 5 consultas inventadas por você',ir:'banco'},
  {id:'d',min:30,t:'Treino infinito misturado: 2 rodadas',ir:'treino'},
  {id:'e',min:30,t:'Fase nova: média, mediana e desvio',ir:'fase:e4-media'},
  {id:'f',min:30,t:'Fase nova: lógica, quem quebra a regra?',ir:'fase:g3-logica'},
  {id:'g',min:30,t:'Fase nova: probabilidade, com a fraude e o alarme',ir:'fase:e4-prob'}],
 edital:{visto:'2026-12-29',t:'Nenhuma retificação no site da FGV.',link:'https://conhecimento.fgv.br/concursos/bcb26/auditor'}
};
