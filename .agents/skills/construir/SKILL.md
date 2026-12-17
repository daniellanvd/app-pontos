---
name: construir
description: Implementa uma tela ou função no projeto. Use quando a pessoa pede para criar, adicionar ou melhorar uma parte da aplicação, aprova um plano ou diz "pode construir", "faz a tela que planejamos" ou "implementa o plano".
---

# Construir

1. Confira se o pedido já tem um plano combinado, em `docs/planos/` ou na conversa. Se for uma tela, função ou regra nova e ainda não houver plano, use antes a skill `planejar`. Leia também as instruções do projeto e o fluxo mais parecido que já existe. Se o pedido vier do AI Squad, use a primeira versão combinada como limite.
2. Implemente uma parte que a pessoa consiga experimentar. Antes de criar um arquivo, abra o exemplo equivalente do projeto e copie a estrutura dele. Em um projeto com `.agents/rules/padroes-do-projeto.md`, siga a tabela "O que usar em cada caso" e a receita de cadastro: não crie outro formato de lista, de formulário ou de campo.
3. Ao adaptar o projeto para o assunto da pessoa, ou ao criar um cadastro novo, leve o assunto para a Visão geral (`/app`) seguindo `.agents/rules/visao-geral.md`: quatro números com comparação e mini gráfico, um gráfico de evolução, um de divisão e as listas, com dados de exemplo para nada abrir vazio. Não troque a cor nem o modo escuro do tema sem a pessoa pedir.
4. Se a mudança criou ou alterou tabela em `src/server/db/schema.ts`, rode `npm run db:push` você mesmo, logo depois de editar o arquivo e sem perguntar à pessoa. Ele aplica só no ambiente de teste; a produção recebe a mudança ao publicar. Se o comando parar avisando que apaga dados, explique o que seria apagado e espere o sim dela.
5. Rode as checagens adequadas e, se a aplicação puder rodar, experimente o fluxo como alguém que vai usá-lo. Use dados de exemplo se precisar criar registros para o teste. Releia o código como quem vai aprová-lo: arquivos curtos, nada duplicado e nada sem uso.
6. Mostre onde a mudança aparece, como experimentá-la e o que ficou pendente. Trate publicação como uma ação separada.
