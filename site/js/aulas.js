// AULAS: o mesmo assunto por quatro caminhos. Conteúdo puro, sem motor.
// Cada jeito: f = falas do Bip (até 15 palavras), lab = peça do laboratório, t = o que eu faço, ok = quando está feito, fim = o que ficou.
// O quinto jeito, "Na mão", é a bancada e não precisa de texto aqui.
window.JEITOS={demo:'Ver acontecer',simples:'Número pequeno',dia:'Do dia a dia',empresa:'Caso de trabalho',mao:'Na mão'};
(()=>{
const troca=n=>s=>s.mexeu.size>=(n||1),deu=(...x)=>s=>x.every(k=>s.usou.has(k));
window.AULAS={
'Média':{
 demo:{f:['A média é o ponto de apoio que deixa a régua equilibrada.'],lab:{w:'regua',v:[2,4,6,8],mostra:['media'],max:20},t:'Arraste o 8 até o 16. O apoio azul vai atrás.',ok:s=>s.v.includes(16)&&s.media===7,fim:'O total subiu 8. Dividido por 4 blocos, a média subiu 2.'},
 simples:{f:['Dois blocos: um no 2 e outro no 6.','A média é o meio do caminho entre eles: 4.'],lab:{w:'regua',v:[2,6],mostra:['media'],max:12},t:'Mexa nos dois blocos até a média ser 5.',ok:s=>s.media===5&&s.mexeu.size>0,fim:'A soma tem de dar 10, porque 10 dividido por 2 é 5.'},
 dia:{f:['Quatro amigos racham a conta por igual. Média é isso.'],lab:{w:'regua',v:[10,20,30,40],mostra:['media'],max:60},t:'Quem gastou 40 pediu mais: leve até 60.',ok:s=>s.v.includes(60)&&s.media===30,fim:'O total foi de 100 para 120. Cada um paga 30, em vez de 25.'},
 empresa:{f:['Quatro testes demoram 5 segundos em média. O total é 20.'],lab:{w:'regua',v:[5,5,5,5],mostra:['media'],max:20},t:'Um teste travou: leve um bloco até 17.',ok:s=>s.v.includes(17)&&s.media===8,fim:'A média foi a 8, e nenhum teste comum demora isso.'}},
'Mediana':{
 demo:{f:['A mediana é quem fica no meio da fila em ordem.'],lab:{w:'regua',v:[2,4,5,7,9],mostra:['media','mediana'],max:40},t:'Arraste o 9 até perto do 40. Veja quem não se mexe.',ok:s=>Math.max(...s.v)>=35&&s.mediana===5,fim:'A média foi puxada. A mediana ficou no 5.'},
 simples:{f:['Três blocos em ordem: 1, 4 e 6. O do meio é o 4.'],lab:{w:'regua',v:[1,4,6],mostra:['mediana'],max:20},t:'Leve o 6 até o 20. A mediana muda?',ok:s=>s.v.includes(20)&&s.mediana===4,fim:'Continua um de cada lado. A mediana segue no 4.'},
 dia:{f:['Fila por altura: a mediana é a pessoa bem no meio.','Se o mais alto subir num banco, o meio é o mesmo.'],lab:{w:'regua',v:[3,5,6,8,10],mostra:['mediana'],max:20},t:'Suba o 10 num banco: leve até 15 ou mais.',ok:s=>Math.max(...s.v)>=15&&s.mediana===6,fim:'A ordem da fila não mudou, então o do meio também não.'},
 empresa:{f:['Cinco salários, em mil reais. Um deles é do presidente.'],lab:{w:'regua',v:[4,5,5,6,8],mostra:['media','mediana'],max:60},t:'O presidente ganha 58. Leve o 8 até lá.',ok:s=>Math.max(...s.v)>=55&&s.mediana===5,fim:'A média disparou. A mediana, 5, descreve melhor o comum.'}},
'Moda':{
 demo:{f:['A moda é a pilha mais alta: o valor que mais se repete.'],lab:{w:'regua',v:[2,5,5,8,11],mostra:['moda'],max:14},t:'Faça a pilha do 8 ficar maior que a do 5.',ok:s=>s.modas.length===1&&s.modas[0]===8,fim:'A moda é o valor da pilha, 8. Não é a altura dela.'},
 simples:{f:['Aqui ninguém se repete. Então não existe moda.'],lab:{w:'regua',v:[1,3,6],mostra:['moda'],max:10},t:'Crie uma moda: junte dois blocos iguais.',ok:s=>s.modas.length===1,fim:'Bastou repetir um valor. Ele virou a moda.'},
 dia:{f:['Números de sapato vendidos hoje. A loja repõe o que mais sai.'],lab:{w:'regua',v:[36,38,38,40,42],mostra:['media','moda'],max:50},t:'Faça o 40 virar o mais vendido.',ok:s=>s.modas.length===1&&s.modas[0]===40,fim:'Ninguém compra o tamanho médio. A loja olha a moda.'},
 empresa:{f:['Quantos erros cada versão teve. Pode haver duas modas.'],lab:{w:'regua',v:[1,1,4,7,9],mostra:['moda'],max:12},t:'Crie um empate: duas pilhas de dois.',ok:s=>s.modas.length===2,fim:'Dois valores empatados: o conjunto é bimodal.'}},
'Desvio padrão':{
 demo:{f:['A faixa roxa mostra a distância típica até a média.'],lab:{w:'regua',v:[8,12,8,12],mostra:['media','dp'],max:20,botoes:[['Espalhar',v=>{const m=M.est.media(v);return v.map(x=>x<m?x-1:x>m?x+1:x)}],['Juntar',v=>{const m=M.est.media(v);return v.map(x=>x<m?x+1:x>m?x-1:x)}]]},t:'Clique em Espalhar até o desvio chegar a 5.',ok:s=>s.dp===5,fim:'A média ficou no 10. Só o espalhamento cresceu.'},
 simples:{f:['Dois blocos: 4 e 6. A média é 5.','Cada um está a 1 de distância. O desvio é 1.'],lab:{w:'regua',v:[4,6],mostra:['media','dp'],max:10},t:'Deixe os dois no mesmo lugar.',ok:s=>s.dp===0,fim:'Sem distância até a média, o desvio é zero.'},
 dia:{f:['Dois ônibus demoram 10 minutos em média.','Um é pontual. O outro, uma loteria. Muda o desvio.'],lab:{w:'regua',v:[9,11,9,11],mostra:['media','dp'],max:20},t:'Vire loteria: passe o desvio de 4, com a média em 10.',ok:s=>s.dp>4&&Math.abs(s.media-10)<.01,fim:'A mesma média esconde viagens bem diferentes.'},
 empresa:{f:['Todos os tempos sobem 5 segundos. O desvio muda?'],lab:{w:'regua',v:[2,6,2,6],mostra:['media','dp'],max:30,botoes:[['Somar 5 em todos',v=>v.map(x=>x+5)],['Dobrar todos',v=>v.map(x=>x*2)]]},t:'Use os dois botões e compare o desvio.',ok:s=>s.mexeu.has('Somar 5 em todos')&&s.mexeu.has('Dobrar todos'),fim:'Somar anda com todos: o desvio fica. Multiplicar estica: o desvio multiplica.'}},
'Probabilidade':{
 demo:{f:['A chance é quantas servem, dividido pelo total.'],lab:{w:'urna',a:1,r:3},t:'A chance de azul é 25%. Leve até 50%.',ok:s=>s.p===.5,fim:'Metade azul, metade vermelha. O que manda é a proporção.'},
 simples:{f:['Uma azul e uma vermelha: 1 em 2.'],lab:{w:'urna',a:1,r:1},t:'Ponha vermelhas até a azul ter 1 chance em 4.',ok:s=>s.p===.25,fim:'Você não mexeu nas azuis. O total cresceu e a chance caiu.'},
 dia:{f:['Rifa: você tem 2 números, em 10 vendidos.'],lab:{w:'urna',a:2,r:8},t:'Sorteie 100 vezes. Você ganha perto de quantas?',ok:s=>s.sorteou>0,fim:'Fica por volta de 20, e quase nunca é 20 exato. Chance é tendência.'},
 empresa:{f:['De 12 testes, 3 falham, os vermelhos.'],lab:{w:'urna',a:9,r:3},t:'Conserte os testes: deixe a falha em 10% ou menos.',ok:s=>1-s.p<=.1001,fim:'Falhar e passar somam 100%. Sabendo uma, você sabe a outra.'}},
'Condicional':{
 demo:{f:['Vermelho é fraude. O sino é o alarme.','O que você já sabe apaga o resto.'],lab:{w:'grade',n:20,f:4,fa:3,ba:3,nf:'fraude',na:'alarme'},t:'Compare "Só fraude" com "Só alarme".',ok:deu('f','a'),fim:'3 em 4 fraudes tocam. Mas só 3 em 6 alarmes são fraude.'},
 simples:{f:['São 10 pessoas. Duas estão gripadas, em vermelho.'],lab:{w:'grade',n:10,f:2,fa:1,ba:3,nf:'gripe',na:'tosse'},t:'Alguém tossiu. Mostre só quem tosse.',ok:s=>s.modo==='a',fim:'São 4 com tosse e 1 com gripe. O total virou 4, não 10.'},
 dia:{f:['Dias nublados têm sino. Dias de chuva são vermelhos.'],lab:{w:'grade',n:30,f:6,fa:6,ba:6,nf:'chuva',na:'nublado'},t:'Compare: na chuva, está nublado? E nublado, chove?',ok:deu('f','a'),fim:'Toda chuva veio com nuvem. Mas só metade dos nublados choveu.'},
 empresa:{f:['Um teste automático acusa erro, o sino. Bugs são vermelhos.'],lab:{w:'grade',n:40,f:4,fa:4,ba:8,nf:'bug',na:'acusados'},t:'O teste acusou. Mostre só os acusados.',ok:s=>s.modo==='a',fim:'Ele pega todos os bugs, mas só 4 em 12 avisos são bug.'}},
'Eventos juntos':{
 demo:{f:['Cada portão corta uma parte do que sobrou.'],lab:{w:'portoes',g:[2,2]},t:'Faça chegar só 1 dos 16.',ok:s=>s.k===1,fim:'Um quarto de um quarto é um dezesseis avos. Multiplica.'},
 simples:{f:['Uma moeda: metade dá cara.','Duas moedas: metade da metade.'],lab:{w:'portoes',g:[2,4],n:8},t:'Deixe os dois portões como moedas: 1 em 2.',ok:s=>s.g.every(x=>x===2),fim:'1/2 vezes 1/2 é 1/4. Duas caras saem 1 vez em 4.'},
 dia:{f:['Você só sai se acordar cedo E não chover.'],lab:{w:'portoes',g:[4,4],n:16},t:'Afrouxe os portões até chegarem 4 de 16.',ok:s=>s.k===4,fim:'Exigir duas coisas nunca aumenta a chance.'},
 empresa:{f:['Três servidores precisam falhar juntos para cair tudo.'],lab:{w:'portoes',g:[2,2,2],n:64,op:[2,4]},t:'Melhore os três: cada um falha 1 em 4.',ok:s=>s.k===1,fim:'Cai 1 vez em 64. Por isso se faz cópia de segurança.'}},
'E e OU':{
 demo:{f:['Verde é verdadeira. Vire P e Q e observe.'],lab:{w:'logica',f:[['P e Q',(p,q)=>p&&q],['P ou Q',(p,q)=>p||q]]},t:'Teste os quatro casos.',ok:s=>s.vistos.size===4,fim:'O E acendeu em um caso. O OU apagou em um caso.'},
 simples:{f:['Só o E, por enquanto.'],lab:{w:'logica',p:false,q:false,f:[['P e Q',(p,q)=>p&&q]]},t:'Acenda a frase.',ok:s=>s.v[0],fim:'O E pede as duas. Não tem outro jeito.'},
 dia:{f:['Sobremesa: "tem bolo ou tem sorvete".'],lab:{w:'logica',np:'Bolo',nq:'Sorvete',f:[['Tem bolo ou sorvete',(p,q)=>p||q]]},t:'Deixe a frase falsa.',ok:s=>!s.v[0],fim:'Só faltando os dois. E com os dois, ela continua verdadeira.'},
 empresa:{f:['O sistema sobe se os testes passam E alguém aprova.'],lab:{w:'logica',np:'Testes',nq:'Aprovação',p:false,q:false,f:[['Pode subir',(p,q)=>p&&q],['Regra errada, com OU',(p,q)=>p||q]]},t:'Ache um caso em que só a regra errada deixa subir.',ok:s=>!s.v[0]&&s.v[1],fim:'Trocar E por OU deixaria subir sem aprovação ou sem teste.'}},
'Se então':{
 demo:{f:['Se P, então Q. Só um caso apaga esta frase.'],lab:{w:'logica',f:[['Se P, então Q',(p,q)=>!p||q]]},t:'Vire P e Q até ela ficar falsa.',ok:s=>!s.v[0],fim:'P aconteceu e Q não. É o único caso que quebra.'},
 simples:{f:['Compare a frase com ela virada e negada.'],lab:{w:'logica',f:[['Se P, então Q',(p,q)=>!p||q],['Se não Q, então não P',(p,q)=>q||!p]]},t:'Teste os quatro casos.',ok:s=>s.vistos.size===4,fim:'As duas andam sempre juntas. Dizem a mesma coisa.'},
 dia:{f:['Promessa: "se você passar, eu pago o jantar".'],lab:{w:'logica',np:'Passou',nq:'Pagou',f:[['A promessa foi cumprida',(p,q)=>!p||q]]},t:'Ache o caso em que ele quebrou a promessa.',ok:s=>!s.v[0],fim:'Passou e ele não pagou. Se não passou, não há o que cobrar.'},
 empresa:{f:['Regra: se o erro é grave, então avisa o plantão.'],lab:{w:'logica',np:'Grave',nq:'Avisou',f:[['Se grave, então avisa',(p,q)=>!p||q],['Se avisa, então é grave',(p,q)=>!q||p]]},t:'Ache um caso em que as duas frases discordam.',ok:s=>s.v[0]!==s.v[1],fim:'Virar sem negar cria outra regra. É a pegadinha favorita das provas.'}},
'Negação':{
 demo:{f:['A negação acende sempre que a original apaga.'],lab:{w:'logica',f:[['P e Q',(p,q)=>p&&q],['não P e não Q',(p,q)=>!p&&!q],['não P ou não Q',(p,q)=>!p||!q]]},t:'Teste os quatro casos e ache o contrário de P e Q.',ok:s=>s.vistos.size===4,fim:'É "não P ou não Q". A outra apagou junto em dois casos.'},
 simples:{f:['Negar é só trocar: sim vira não.'],lab:{w:'logica',f:[['P',p=>p],['não P',p=>!p]]},t:'Vire P e veja as duas.',ok:s=>!s.p,fim:'Nunca acendem juntas, e nunca apagam juntas.'},
 dia:{f:['"Tem pão e tem café." Quando isso é mentira?'],lab:{w:'logica',np:'Pão',nq:'Café',f:[['Tem pão e café',(p,q)=>p&&q],['Falta pão ou falta café',(p,q)=>!p||!q]]},t:'Faça a frase virar mentira tirando uma coisa só.',ok:s=>!s.v[0]&&(s.p||s.q),fim:'Faltou um, já é mentira. Por isso o E vira OU.'},
 empresa:{f:['O chefe disse: "o teste passou ou o prazo acabou".'],lab:{w:'logica',np:'Teste passou',nq:'Prazo acabou',f:[['A frase do chefe',(p,q)=>p||q],['Não passou e não acabou',(p,q)=>!p&&!q]]},t:'Ache o único caso em que o chefe errou.',ok:s=>!s.v[0],fim:'Para negar o OU, as duas partes falham: ele vira E.'}},
'WHERE':{
 demo:{f:['Cada cartão é uma linha. Só sobe quem cumpre a regra.'],lab:{w:'filtro',rows:[['Ana','BH','25 anos'],['Beto','SP','17 anos'],['Caio','BH','16 anos'],['Duda','RJ','30 anos']],regras:[["cidade = 'BH'",r=>r[1]==='BH'],['idade >= 18',r=>parseInt(r[2])>=18]]},t:'Troque AND por OR e veja quem entra.',ok:deu('AND','OR'),fim:'AND aperta o filtro. OR afrouxa.'},
 simples:{f:['Três números e uma regra só: maior que 5.'],lab:{w:'filtro',rows:[['3'],['6'],['9']],regras:[['n > 5',r=>+r[0]>5]]},t:'Desligue a regra. Quantos passam sem filtro?',ok:s=>!s.on[0],fim:'Sem WHERE, vem a tabela inteira.'},
 dia:{f:['Na porta da festa: ter convite E ter 18 anos.'],lab:{w:'filtro',rows:[['Lia','convite','20 anos'],['Rui','sem convite','30 anos'],['Bia','convite','15 anos']],regras:[['tem convite',r=>r[1]==='convite'],['18 ou mais',r=>parseInt(r[2])>=18]]},t:'Troque para OR. Quem entra que não devia?',ok:deu('AND','OR'),fim:'Com OR entram os três. Cada um cumpre pelo menos uma.'},
 empresa:{f:['Filtro de erros: gravidade alta e ainda aberto.'],lab:{w:'filtro',op:'OR',rows:[['Bug 1','alta','aberto'],['Bug 2','alta','fechado'],['Bug 3','baixa','aberto'],['Bug 4','baixa','fechado']],regras:[["gravidade = 'alta'",r=>r[1]==='alta'],["status = 'aberto'",r=>r[2]==='aberto']]},t:'O filtro trouxe bug demais. Deixe só o Bug 1.',ok:s=>s.n===1,fim:'As duas regras precisam valer: AND.'}},
'JOIN':{
 demo:{f:['Número igual liga. Quem não tem par é que muda tudo.'],lab:{w:'juncao',ne:'pacientes',nd:'consultas',e:[[1,'Ana'],[2,'Beto'],[3,'Caio']],d:[[1,'Cardio'],[2,'Olhos'],[9,'Raio-X']],fixo:1},t:'Troque para LEFT e procure o Caio.',ok:deu('INNER','LEFT'),fim:'INNER joga fora quem está sem par. LEFT guarda, com NULL.'},
 simples:{f:['Uma pessoa e duas notas. Quantas linhas saem?'],lab:{w:'juncao',ne:'alunos',nd:'notas',e:[[1,'Ana']],d:[[1,8],[1,9]]},t:'Repita uma linha da direita e conte de novo.',ok:s=>s.mexeu>0&&s.n===3,fim:'Cada par vale uma linha. Três notas, três linhas.'},
 dia:{f:['Lista de convidados e lista de presentes recebidos.'],lab:{w:'juncao',ne:'convidados',nd:'presentes',e:[[1,'Lia'],[2,'Rui'],[3,'Bia']],d:[[1,'livro'],[3,'vaso']],fixo:1},t:'Quem não deu presente? Use a junção que mostra.',ok:s=>s.tipo==='LEFT',fim:'O LEFT mostra o Rui com NULL. O INNER esconderia ele.'},
 empresa:{f:['Requisitos à esquerda, testes à direita.','Requisito sem teste é um risco escondido.'],lab:{w:'juncao',ne:'requisitos',nd:'testes',e:[[1,'Login'],[2,'Pix'],[3,'Extrato']],d:[[1,'CT-01'],[1,'CT-02'],[3,'CT-03']]},t:'Ache o requisito sem nenhum teste.',ok:s=>s.tipo==='LEFT',fim:'Pix aparece com NULL. LEFT JOIN acha o que falta.'}},
'GROUP BY':{
 demo:{f:['Seis vendas soltas são seis linhas.'],lab:{w:'pilha',itens:['Sul','Norte','Sul','Leste','Sul','Leste']},t:'Junte os iguais e conte as pilhas.',ok:s=>s.junto,fim:'Três lojas, três linhas. A altura é o COUNT.'},
 simples:{f:['Três caixas: A, A e B.'],lab:{w:'pilha',itens:['A','A','B']},t:'Junte os iguais. Quantas linhas sobram?',ok:s=>s.junto,fim:'Duas linhas: A com 2 e B com 1.'},
 dia:{f:['Roupa lavada: você junta meia com meia, camisa com camisa.'],lab:{w:'pilha',itens:['meia','camisa','meia','calça','meia']},t:'Arrume a gaveta: junte os iguais.',ok:s=>s.junto,fim:'Cada tipo virou um monte. Isso é agrupar.'},
 empresa:{f:['Sete erros na semana. O chefe quer o total por tela.'],lab:{w:'pilha',itens:['Login','Pix','Login','Extrato','Login','Pix','Login']},t:'Agrupe por tela.',ok:s=>s.junto,fim:'GROUP BY tela dá 3 linhas. O COUNT diz onde dói mais.'}},
'ORDER BY':{
 demo:{f:['Ordenar não muda as pilhas. Só muda o lugar delas.'],lab:{w:'pilha',itens:['Sul','Norte','Sul','Leste','Sul','Leste'],junto:1},t:'Clique em ASC e depois em DESC.',ok:deu('ASC','DESC'),fim:'ASC sobe: menor primeiro. DESC desce: maior primeiro.'},
 simples:{f:['Pilhas de 1 e de 3. Quero a maior na frente.'],lab:{w:'pilha',itens:['A','B','B','B'],junto:1},t:'Escolha a ordem certa.',ok:s=>s.ord==='DESC',fim:'DESC vem de descer: do maior para o menor.'},
 dia:{f:['Tabela do campeonato: o líder aparece em cima.'],lab:{w:'pilha',itens:['Azul','Azul','Azul','Verde','Rosa','Rosa'],junto:1},t:'Monte a tabela: quem tem mais pontos vem antes.',ok:s=>s.ord==='DESC',fim:'Ranking é DESC. O maior abre a lista.'},
 empresa:{f:['Fila de correção: primeiro a tela com menos erros.'],lab:{w:'pilha',itens:['Login','Login','Login','Pix','Pix','Extrato'],junto:1},t:'Deixe a tela com menos erros na frente.',ok:s=>s.ord==='ASC',fim:'ASC começa no menor. É o padrão quando ninguém escreve nada.'}}};
/* assuntos que reúnem outros: o professor ensina o mais fraco deles */
window.AULA_DE={'Tudo junto':['WHERE','JOIN','GROUP BY','ORDER BY']};
})();
