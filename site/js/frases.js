// FRASES para as questões de afirmativas (I, II e III) e de verdadeiro ou falso, comuns nas provas da FGV.
// [texto, é verdadeira?, por quê, conferência]. A conferência roda em testes/questoes.mjs: "S:" é SQL que devolve 1 ou 0; o resto é conta.
window.GRUPOS={SQL:['WHERE','JOIN','GROUP BY','ORDER BY','DISTINCT','HAVING'],'estatística descritiva':['Média','Mediana','Moda','Desvio padrão'],probabilidade:['Probabilidade','Condicional','Eventos juntos'],'lógica proposicional':['E e OU','Se então','Negação']};
window.FRASES={
DISTINCT:[
["O DISTINCT retira do resultado as linhas repetidas.",1,"Cada linha diferente aparece uma vez.","S:SELECT COUNT(*)=3 FROM (SELECT DISTINCT uf FROM transf)"],
["Em SELECT DISTINCT uf, tipo, a repetição é avaliada apenas pela coluna uf.",0,"Vale a linha inteira, com todas as colunas.","S:SELECT COUNT(*)=3 FROM (SELECT DISTINCT uf,tipo FROM transf)"],
["A expressão COUNT(DISTINCT uf) conta quantos valores diferentes existem na coluna uf.",1,"Os repetidos contam uma vez só.","S:SELECT COUNT(DISTINCT uf)=3 FROM transf"],
["O DISTINCT apaga da tabela as linhas repetidas.",0,"Ele só muda o resultado. A tabela fica igual.","S:SELECT (SELECT COUNT(*) FROM transf)=(SELECT COUNT(*) FROM (SELECT DISTINCT uf,tipo FROM transf))"],
["As consultas SELECT DISTINCT uf e SELECT uf com GROUP BY uf devolvem os mesmos valores.",1,"As duas deixam uma linha por valor.","S:SELECT COUNT(*)=0 FROM (SELECT DISTINCT uf FROM transf EXCEPT SELECT uf FROM transf GROUP BY uf)"]],
HAVING:[
["O HAVING filtra grupos, e não linhas soltas.",1,"Ele olha o grupo já formado.","S:SELECT COUNT(*)=2 FROM (SELECT loja FROM recibos GROUP BY loja HAVING COUNT(*)>=3)"],
["O WHERE é avaliado antes do agrupamento, e o HAVING, depois.",1,"Primeiro saem as linhas, depois os grupos.","S:SELECT COUNT(*)=1 FROM (SELECT loja FROM recibos WHERE valor>=10 GROUP BY loja HAVING COUNT(*)>=3)"],
["O filtro HAVING COUNT(*) >= 3 reduz a contagem dos grupos que permanecem no resultado.",0,"O grupo fica inteiro ou sai inteiro.","S:SELECT (SELECT COUNT(*) FROM recibos WHERE loja='Sul' GROUP BY loja HAVING COUNT(*)>=3)<4"],
["Os filtros WHERE valor >= 10 e HAVING SUM(valor) >= 10 são equivalentes.",0,"Um olha cada linha. O outro olha a soma do grupo.","S:SELECT (SELECT COUNT(*) FROM recibos WHERE valor>=10 AND loja='Sul')=(SELECT COUNT(*) FROM recibos WHERE loja='Sul' GROUP BY loja HAVING SUM(valor)>=10)"],
["Uma mesma consulta pode ter WHERE e HAVING.",1,"Cada um filtra em um momento.","S:SELECT COUNT(*)=2 FROM (SELECT loja FROM recibos WHERE valor>5 GROUP BY loja HAVING SUM(valor)>=25)"]],
WHERE:[
["O operador AND devolve apenas as linhas que cumprem todas as condições.",1,"AND exige tudo.","S:SELECT COUNT(*)=2 FROM clientes WHERE cidade='BH' AND idade>=18"],
["Trocar AND por OR, nas mesmas condições, nunca reduz a quantidade de linhas.",1,"Quem cumpre as duas também cumpre uma.","S:SELECT (SELECT COUNT(*) FROM clientes WHERE cidade='BH' OR idade>=40)>=(SELECT COUNT(*) FROM clientes WHERE cidade='BH' AND idade>=40)"],
["Na ausência de parênteses, o OR é avaliado antes do AND.",0,"É o contrário: o AND vem primeiro.","S:SELECT (1 OR 0 AND 0)=0"],
["O filtro idade BETWEEN 18 AND 30 inclui quem tem 18 e quem tem 30 anos.",1,"O BETWEEN inclui as duas pontas.","S:SELECT (18 BETWEEN 18 AND 30) AND (30 BETWEEN 18 AND 30)"],
["A condição coluna = NULL encontra as linhas em que a coluna está sem valor.",0,"Nada é igual a NULL. O certo é IS NULL.","S:SELECT COALESCE(NULL=NULL,0)"],
["O filtro cidade <> 'BH' devolve somente os clientes da cidade de BH.",0,"O sinal quer dizer diferente: exclui BH.","S:SELECT COUNT(*)=0 FROM clientes WHERE cidade<>'BH'"]],
JOIN:[
["O INNER JOIN devolve somente as combinações com correspondência nas duas tabelas.",1,"Sem par, a linha não aparece.","S:SELECT COUNT(*)=4 FROM pacientes p JOIN consultas c ON c.paciente_id=p.id"],
["O LEFT JOIN mantém todas as linhas da tabela da esquerda.",1,"É a esquerda que ele protege.","S:SELECT COUNT(DISTINCT p.id)=5 FROM pacientes p LEFT JOIN consultas c ON c.paciente_id=p.id"],
["No LEFT JOIN, a linha sem correspondência tem as colunas da direita preenchidas com zero.",0,"É NULL, que não é zero.","S:SELECT COUNT(*)>0 FROM pacientes p LEFT JOIN consultas c ON c.paciente_id=p.id WHERE c.paciente_id=0"],
["O LEFT JOIN pode devolver mais linhas do que a tabela da esquerda possui.",1,"Um registro com vários pares se repete.","S:SELECT (SELECT COUNT(*) FROM alunos a LEFT JOIN notas n ON n.aluno_id=a.id)>(SELECT COUNT(*) FROM alunos)"],
["Com as mesmas tabelas e a mesma condição, o INNER JOIN pode devolver mais linhas que o LEFT JOIN.",0,"O LEFT traz tudo do INNER e mais quem ficou sem par.","S:SELECT (SELECT COUNT(*) FROM alunos a JOIN notas n ON n.aluno_id=a.id)>(SELECT COUNT(*) FROM alunos a LEFT JOIN notas n ON n.aluno_id=a.id)"],
["Inverter a ordem das tabelas em um LEFT JOIN não altera o resultado.",0,"Muda quem é a esquerda, e só ela é mantida inteira.","S:SELECT (SELECT COUNT(*) FROM alunos a LEFT JOIN notas n ON n.aluno_id=a.id)=(SELECT COUNT(*) FROM notas n LEFT JOIN alunos a ON n.aluno_id=a.id)"]],
'GROUP BY':[
["O GROUP BY devolve uma linha para cada valor distinto da coluna agrupada.",1,"Cada valor vira um grupo.","S:SELECT (SELECT COUNT(*) FROM (SELECT loja FROM vendas GROUP BY loja))=(SELECT COUNT(DISTINCT loja) FROM vendas)"],
["COUNT(*) conta as linhas do grupo, mesmo quando alguma coluna está com NULL.",1,"O asterisco conta linhas, não valores.","S:SELECT COUNT(*)=1 FROM pacientes p LEFT JOIN consultas c ON c.paciente_id=p.id WHERE p.nome='Caio'"],
["COUNT(coluna) conta inclusive as linhas em que a coluna é NULL.",0,"Com o nome da coluna, o NULL fica de fora.","S:SELECT COUNT(c.tipo)=COUNT(*) FROM pacientes p LEFT JOIN consultas c ON c.paciente_id=p.id"],
["O GROUP BY, sozinho, apresenta os grupos em ordem crescente de contagem.",0,"Ele só agrupa. Para ordenar, use ORDER BY.","S:SELECT (SELECT COUNT(*) FROM vendas GROUP BY loja LIMIT 1)=1"],
["A soma dos COUNT(*) de todos os grupos é igual ao total de linhas lidas.",1,"Cada linha cai em um único grupo.","S:SELECT SUM(k)=(SELECT COUNT(*) FROM vendas) FROM (SELECT COUNT(*) k FROM vendas GROUP BY loja)"]],
'ORDER BY':[
["Quando a direção não é informada, o ORDER BY ordena de forma crescente.",1,"O padrão é ASC.","S:SELECT (SELECT valor FROM vendas ORDER BY valor LIMIT 1)=(SELECT MIN(valor) FROM vendas)"],
["A cláusula ORDER BY valor DESC apresenta primeiro o maior valor.",1,"DESC vai do maior para o menor.","S:SELECT (SELECT valor FROM vendas ORDER BY valor DESC LIMIT 1)=(SELECT MAX(valor) FROM vendas)"],
["O ORDER BY elimina as linhas repetidas do resultado.",0,"Quem elimina é o DISTINCT.","S:SELECT (SELECT COUNT(*) FROM (SELECT loja FROM vendas ORDER BY loja))<(SELECT COUNT(*) FROM vendas)"],
["O ORDER BY reduz a quantidade de linhas devolvidas pela consulta.",0,"Só muda a ordem de exibição.","S:SELECT (SELECT COUNT(*) FROM (SELECT * FROM vendas ORDER BY valor))<(SELECT COUNT(*) FROM vendas)"],
["É possível ordenar o resultado por uma função de agregação, como COUNT(*).",1,"Funciona junto com o GROUP BY.","S:SELECT (SELECT loja FROM vendas GROUP BY loja ORDER BY COUNT(*) DESC LIMIT 1)='Sul'"]],
'Média':[
["Somar 5 a todos os valores aumenta a média em 5.",1,"Todos andam juntos, e a média vai atrás.","media([7,9,11])===media([2,4,6])+5"],
["A média é sempre igual a um dos valores do conjunto.",0,"A média de 2 e 3 é 2,5.","[2,3].includes(media([2,3]))"],
["A soma das diferenças entre cada valor e a média é igual a zero.",1,"O que sobra de um lado falta do outro.","[2,4,9].reduce((a,x)=>a+x-media([2,4,9]),0)===0"],
["A média geral de dois grupos é sempre a média simples das médias dos grupos.",0,"Só quando os grupos têm o mesmo tamanho.","media([2,2,2,6])===media([media([2,2,2]),media([6])])"],
["Se todos os valores dobram, a média também dobra.",1,"A soma dobra e a quantidade não muda.","media([4,8,18])===2*media([2,4,9])"],
["Metade dos valores do conjunto fica sempre abaixo da média.",0,"Isso é a mediana. A média pode ser puxada.","[1,1,1,1,96].filter(x=>x<media([1,1,1,1,96])).length===2.5"]],
'Mediana':[
["Com quantidade par de valores, a mediana é a média dos dois valores centrais.",1,"Some os dois do meio e divida por 2.","mediana([1,3,5,9])===4"],
["O cálculo da mediana depende da soma de todos os valores.",0,"Depende da posição, não da soma.","mediana([1,2,3])!==mediana([1,2,90])"],
["Em um conjunto com cinco valores, aumentar apenas o maior deles não altera a mediana.",1,"O do meio continua o mesmo.","mediana([1,2,3,4,5])===mediana([1,2,3,4,500])"],
["Antes de localizar a mediana, é necessário ordenar os valores.",1,"O meio só faz sentido na fila em ordem.","mediana([9,1,5,2,7])===5&&[9,1,5,2,7].sort((a,b)=>a-b)[2]===5"],
["A mediana de um conjunto é sempre menor que a média.",0,"Um valor muito baixo puxa a média para menos.","mediana([1,9,10])<media([1,9,10])"]],
'Moda':[
["Um conjunto de dados pode ter mais de uma moda.",1,"Basta haver empate no topo.","modas([1,1,2,2,3]).length===2"],
["A moda é a quantidade de vezes em que o valor mais frequente aparece.",0,"A moda é o valor, não a contagem.","moda([5,5,5,2])===3"],
["A moda pode ser determinada para dados não numéricos, como nomes de cidades.",1,"Basta contar repetições.","moda(['BH','SP','BH'])==='BH'"],
["Todo conjunto de dados possui exatamente uma moda.",0,"Pode não haver nenhuma, ou haver várias.","modas([1,1,2,2]).length===1"],
["No conjunto formado por 2, 5, 5, 7 e 9, a moda é igual à mediana.",1,"As duas valem 5.","moda([2,5,5,7,9])===mediana([2,5,5,7,9])"]],
'Desvio padrão':[
["O desvio padrão é a raiz quadrada da variância.",1,"E a variância é o desvio ao quadrado.","perto(dp([1,9,1,9])**2,16)"],
["Somar uma constante a todos os valores aumenta o desvio padrão.",0,"As distâncias até a média não mudam.","dp([7,9,7,9])>dp([4,6,4,6])"],
["Se todos os valores do conjunto são iguais, o desvio padrão é zero.",1,"Ninguém se afasta da média.","dp([7,7,7])===0"],
["Multiplicar todos os valores por 3 multiplica a variância por 3.",0,"Multiplica por 9. O desvio é que triplica.","perto(dp([12,18,12,18])**2,3*dp([4,6,4,6])**2)"],
["Dois conjuntos com a mesma média têm, necessariamente, o mesmo desvio padrão.",0,"O espalhamento pode ser bem diferente.","dp([4,6,4,6])===dp([1,9,1,9])"],
["O desvio padrão é expresso na mesma unidade de medida dos dados.",1,"A variância é que fica na unidade ao quadrado.","perto(dp([4000,6000]),1000*dp([4,6]))"]],
'Probabilidade':[
["A probabilidade de um evento não ocorrer é igual a 1 menos a probabilidade de ele ocorrer.",1,"As duas juntas somam 100%.","1-3/8===5/8"],
["A probabilidade de ocorrer A ou B é sempre a soma das duas probabilidades.",0,"É preciso tirar o que foi contado duas vezes.","[1,2,3,4,5,6].filter(x=>x%2===0||x>3).length===3+3"],
["Eventos mutuamente exclusivos não podem ocorrer ao mesmo tempo.",1,"É a própria definição.","[1,2,3,4,5,6].filter(x=>x%2===0&&x%2===1).length===0"],
["Em dez lançamentos de uma moeda honesta, ocorrem necessariamente cinco caras.",0,"Cinco é a tendência, não uma garantia.","252/1024===1"],
["Em uma urna com 2 bolas azuis e 6 vermelhas, a probabilidade de sair azul é 1/3.",0,"São 2 em 8, ou 1/4.","2/8===1/3"],
["No lançamento de um dado comum, a probabilidade de sair número par é 1/2.",1,"Servem 2, 4 e 6: 3 em 6.","3/6===1/2"]],
'Condicional':[
["Para calcular a probabilidade de A dado B, divide-se a probabilidade de A e B pela de B.",1,"B vira o novo total.","perto((3/20)/(6/20),3/6)"],
["A probabilidade de A dado B é sempre igual à de B dado A.",0,"O total muda quando a condição muda.","3/6===3/4"],
["Se A e B são independentes, saber que B ocorreu não altera a probabilidade de A.",1,"É o que independência quer dizer.","perto((.4*.5)/.5,.4)"],
["Se um sistema detecta 90% das fraudes, então 90% dos seus alertas são fraudes.",0,"Depende de quantos alertas falsos existem.","perto(.01*.9/(.01*.9+.99*.1),.9)"],
["A probabilidade condicional restringe a análise aos casos em que a condição ocorreu.",1,"O resto do mundo é apagado.","[[1,1],[1,0],[0,1],[0,0]].filter(x=>x[1]).length===2"]],
'Eventos juntos':[
["Se dois eventos são independentes, a probabilidade de ambos é o produto das duas.",1,"Em sequência, multiplica.","1/2*1/2===1/4"],
["Eventos mutuamente exclusivos, com probabilidades maiores que zero, são independentes.",0,"Se um ocorre, o outro fica impossível. Isso é depender.","0===1/2*1/2"],
["A probabilidade de A e B ocorrerem juntos nunca é maior que a de A sozinho.",1,"Exigir mais uma coisa só reduz.","[.1,.5,1].every(b=>.4*b<=.4)"],
["Em sorteios sem reposição, o primeiro resultado não interfere no segundo.",0,"O que saiu muda o que sobrou.","4/10===3/9"],
["No lançamento de duas moedas, a probabilidade de sair pelo menos uma cara é 3/4.",1,"Só um dos quatro casos não tem cara.","1-1/2*1/2===3/4"]],
'E e OU':[
["A proposição \"P e Q\" só é verdadeira quando as duas partes são verdadeiras.",1,"Uma falha já derruba o E.","PQ.filter(l=>l[0]&&l[1]).length===1"],
["A proposição \"P ou Q\" é falsa quando apenas uma das partes é falsa.",0,"Só é falsa quando as duas são falsas.","!(true||false)"],
["Se P é falsa, então \"P e Q\" é falsa, qualquer que seja o valor de Q.",1,"O E já perdeu uma das partes.","sempre((p,q)=>!p,(p,q)=>!(p&&q))"],
["No \"ou\" inclusivo, as duas partes não podem ser verdadeiras ao mesmo tempo.",0,"Podem. Quem proíbe é o ou exclusivo.","!(true||true)"]],
'Se então':[
["A proposição \"Se P, então Q\" é verdadeira sempre que P é falsa.",1,"Sem a primeira parte, nada foi prometido.","sempre((p,q)=>!p,se)"],
["\"Se P, então Q\" equivale a \"Se Q, então P\".",0,"Só virar cria outra regra.","igual(se,(p,q)=>se(q,p))"],
["\"Se P, então Q\" equivale a \"Se não Q, então não P\".",1,"Virou e negou as duas.","igual(se,(p,q)=>se(!q,!p))"],
["\"Se P, então Q\" equivale a \"não P ou Q\".",1,"Nega a primeira e troca por OU.","igual(se,(p,q)=>!p||q)"],
["\"Se P, então Q\" equivale a \"Se não P, então não Q\".",0,"Só negar, sem virar, cria outra regra.","igual(se,(p,q)=>se(!p,!q))"]],
'Negação':[
["A negação de \"P e Q\" é \"não P ou não Q\".",1,"Nega as partes e troca E por OU.","nega((p,q)=>p&&q,(p,q)=>!p||!q)"],
["A negação de \"P ou Q\" é \"não P ou não Q\".",0,"Faltou trocar o OU por E.","nega((p,q)=>p||q,(p,q)=>!p||!q)"],
["A negação de \"Se P, então Q\" é \"P e não Q\".",1,"É o único caso que quebra a regra.","nega(se,(p,q)=>p&&!q)"],
["A negação de \"Todo auditor é servidor\" é \"Nenhum auditor é servidor\".",0,"Basta existir um que não seja.","negaT(l=>l.every(x=>x),l=>l.every(x=>!x))"],
["A negação de \"Se P, então Q\" é \"Se não P, então não Q\".",0,"A negação do se-então usa E, não outro se-então.","nega(se,(p,q)=>se(!p,!q))"]]};
