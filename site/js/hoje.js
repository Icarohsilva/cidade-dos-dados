// O DIA DE HOJE. É o arquivo que o Claude troca a cada "hoje". Pequeno de propósito.
// ir: revisao | treino | treino:TEMA | prova | chefe | banco | mao:ID | leitura | aula:TEMA | fase:ID | fora
window.HOJE={
 data:'2026-12-30',
 titulo:'1 assunto novo e 3 reforços',
 novidade:'Aba "Do zero", aqui em cima: cada assunto contado como história, sem símbolo, com um caso real no fim. Ela também aparece sozinha quando você erra muito. E a fase DISTINCT e HAVING: a máquina que cospe caixa repetida e as torres que caem inteiras. Tem um bicho escondido no começo dela. Faça os blocos de cima para baixo: o que você já viu volta sozinho em "Lembrar hoje".',
 missoes:[
  {id:'a',min:30,t:'NOVO. Fase DISTINCT e HAVING, até vencer o chefe',ir:'fase:e1-grupos'},
  {id:'b',min:30,t:'REFORÇO. Desvio padrão: veja do zero e clique em Treinar agora',ir:'zero:Desvio padrão'},
  {id:'c',min:30,t:'REFORÇO. Se então: veja do zero e clique em Treinar agora',ir:'zero:Se então'},
  {id:'d',min:30,t:'MISTURA. Treino que puxa os seus pontos fracos: 2 rodadas',ir:'treino'}],
 edital:{visto:'2026-12-30',t:'Nenhuma notícia de retificação. A página da FGV não abriu hoje para o Claude; confira no link.',link:'https://conhecimento.fgv.br/concursos/bcb26/auditor'}
};
