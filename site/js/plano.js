// PLANO ATÉ A PROVA. Muda pouco: só quando um distrito fica pronto ou o edital muda.
window.PROVA='2027-04-11';window.INICIO='2026-12-29';window.META_DIA=120;
window.DISCS=[['G1','Português',10],['G2','Inglês',8],['G3','Lógica',6],['G4','Legislação e Ética',6],['E1','Dados e SQL',10],['E2','Programação',6],['E3','Engenharia de dados',8],['E4','Estatística',10],['E5','BI e visualização',6],['E6','ML e IA',8],['E7','Governança e LGPD',6],['E8','Decisão e setor público',6]];
// semana em que cada disciplina começa no jogo
window.COMECA={G1:1,G2:1,G3:1,G4:2,E1:1,E2:6,E3:7,E4:1,E5:5,E6:8,E7:10,E8:11};
// fases que existem de verdade no jogo. Ao criar uma fase, acrescente uma linha aqui.
window.FASES=[{id:'e1-sql',disc:'E1',nome:'SQL básico',poderes:3,arq:'js/fase-e1-sql.js'},{id:'e1-grupos',disc:'E1',nome:'DISTINCT e HAVING',poderes:2,arq:'js/fase-e1-grupos.js'},{id:'e4-media',disc:'E4',nome:'Média, mediana e desvio',poderes:3,arq:'js/fase-e4-media.js'},{id:'g3-logica',disc:'G3',nome:'E, OU, se-então e negação',poderes:3,arq:'js/fase-g3-logica.js'},{id:'e4-prob',disc:'E4',nome:'Probabilidade',poderes:3,arq:'js/fase-e4-prob.js'}];
window.SEMANAS=[
['2026-12-28','SQL básico, começo de português e inglês','Montar o projeto'],
['2027-01-04','SQL avançado, modelagem, DW e NoSQL. Lei 8.112','Inscrição abre em 04/01, às 16h'],
['2027-01-11','Estatística descritiva e probabilidade. Lógica','Mini-simulado de 20 questões'],
['2027-01-18','Distribuições, inferência e testes. Leis 8.429 e 12.846','Fechar a estatística básica'],
['2027-01-25','BI, visualização e DAX. Contagem e geometria','Decidir a cidade da vaga e prova do mês'],
['2027-02-01','Python, pandas, R, Git e Docker','Inscrição até 04/02, 18h. Pagar até 05/02'],
['2027-02-08','ETL, Spark, Kafka, Airflow e nuvem','1ª discursiva'],
['2027-02-15','Machine learning clássico e métricas','Mini-simulado de 45 questões'],
['2027-02-22','Redes neurais, LLM, RAG e agentes. Regressão','2ª discursiva e prova do mês'],
['2027-03-01','Governança, LGPD e segurança. Séries e inferência causal','3ª discursiva'],
['2027-03-08','Decisão e setor público. Sobrevivência e valores extremos','Fim do conteúdo novo'],
['2027-03-15','Revisão dos distritos mais fracos','Simulado 1: Dataprev 2026'],
['2027-03-22','Revisão misturada e discursivas','Simulado 2: CVM 2024'],
['2027-03-29','Revisão misturada e discursivas','Simulado 3: completo, 90 questões'],
['2027-04-05','Revisão leve, nada novo','Local de prova em 05/04. Prova no domingo, 11/04']];
// o que o Claude constrói em cada dia da semana (a partir da semana 2)
window.OBRA=['Poder 1 da fase nova','Poder 2 da fase nova','Poder 3 da fase nova','Chefe da fase e questões','Português e inglês da semana','Reforço dos erros da semana','Prova da semana'];
window.OBRA_DIA={'2026-12-29':'Montar o projeto e treinar JOIN','2026-12-30':'HAVING e DISTINCT','2026-12-31':'Português: o trilho da crase','2027-01-01':'Inglês: o capitão','2027-01-02':'Reforço dos erros da semana','2027-01-03':'Prova da semana'};
