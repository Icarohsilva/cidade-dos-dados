# Estado do projeto

O bilhete de um Claude para o outro. Leia no começo, atualize ao começar uma etapa e ao terminar.

## Fazendo agora

Evolução pedida pelo Icaro em 29/12 (auditoria e jogo mais adaptativo). Cada passo pronto vai direto para a `main`.

- [ ] 1. Auditoria em `docs/auditoria.md`
- [ ] 2. Certeza, dúvida ou chute, tempo de resposta e domínio por assunto (`site/js/dominio.js`)
- [ ] 3. Bip professor: "Explique de outro jeito" (`site/js/professor.js`)
- [ ] 4. Fase nova de Estatística: média, mediana e desvio (`e4-media`)
- [ ] 5. Escada de leitura até o padrão FGV
- [ ] 6. Testes, progresso antigo, documentação e publicação verde

**Outra conversa, em paralelo (29/12, 15h): celular e PWA.** Mexe em arquivos novos (`site/css/celular.css`, `site/js/celular.js`, `site/sw.js`, `site/app.webmanifest`, `site/lib/`) e em poucas linhas de `motor.js` (câmera) e do `<head>`. Não faça ajuste de celular nem de câmera na obra do ensino.

**Atenção, a voz mudou em 29/12:** as falas agora são áudios gravados, e `motor.js`, `arena.js`, `robo.mjs` e `index.html` mudaram. Dê `git pull` antes de seguir. Fala nova funciona sem áudio (sai na voz do navegador) e pode ser gravada depois: veja "Voz do Bip" em `docs/COMO-ATUALIZAR.md`.

## Próximo passo

Obra de 30/12: HAVING e DISTINCT, como um poder novo de SQL. Ainda não existe pacote em `pacotes/`.

## Fila

1. Pacote S01: HAVING e DISTINCT (30/12), crase (31/12), inglês com ordens curtas (01/01).
2. Marcar "certeza, dúvida ou chute" na resposta.
3. Prova do mês, com 45 questões e relógio. Primeira no fim de janeiro.
4. Pacote S02, antes de 04/01.

## Últimas novidades usadas (não repetir o tipo por 7 dias)

- 29/12: treino infinito, evento do dia, visuais por tempo de estudo, bancada com mini banco.

## Diário (os 10 últimos, o mais novo em cima)

- 29/12: voz do Bip gravada (Kokoro, Dora), igual em todo navegador, em `site/voz/`. Fala nova: ver "Voz do Bip" em `docs/COMO-ATUALIZAR.md`. Ícone do navegador em `site/icone.svg`.
- 29/12: voz do Bip. No site, o jogo escolhe a melhor voz feminina pt-BR do navegador (`M.escolheVoz`). A mais natural é a Francisca, no Edge.
- 29/12: jogo criado. Fase E1 SQL básico completa, progresso, testes e publicação automática.
