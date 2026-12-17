---
name: testar
description: Testa a aplicação, encontra o que falha e já corrige. Use quando a pessoa pede para conferir um fluxo, testar uma mudança ou checar se a versão está pronta, diz "testa o meu sistema", "testa o que foi construído" ou "confere se funciona", e também quando um botão, tela, integração ou comando apresenta erro ou comportamento inesperado.
---

# Testar

Testar aqui inclui consertar. Quando algo falhar, investigue a causa, corrija e teste de novo, sem esperar a pessoa pedir. Só pare nos casos do passo 5.

1. Transforme o pedido em uma ação observável. Para cadastrar um pedido, por exemplo, confirme que ele aparece na lista e continua lá após recarregar a página. Se a pessoa já chegou com um erro, comece reproduzindo esse erro com o menor exemplo útil. Se não conseguir reproduzir, use o erro e as evidências disponíveis para delimitar a causa.
2. Rode as checagens que cobrem o fluxo e experimente a aplicação quando possível. Confira o caminho principal e um erro que faria diferença para quem vai usar, como tentar salvar sem preencher um campo obrigatório.
3. Use registros de exemplo e prefira o ambiente de desenvolvimento para testes que alterem dados. Para conferir produção, use checagens de leitura ou o fluxo de teste expressamente autorizado.
4. Para cada falha, inspecione o caminho que produz o erro e faça uma correção focada. Erro de tabela ou coluna que não existe no computador quase sempre se resolve rodando `npm run db:push`; no site publicado, quer dizer que a mudança ainda não foi publicada. Preserve os dados, o trabalho local da pessoa e o comportamento dos fluxos vizinhos.
5. Repita o mesmo cenário e rode as checagens relevantes até passar. Pare e pergunte antes de corrigir quando a correção apagar dados, mudar algo combinado no plano ou depender de acesso, configuração ou decisão que só a pessoa tem. Nesse caso, explique exatamente o que impede concluir.
6. Informe o que passou, o que falhava e foi corrigido, com a causa em uma frase, e o que ficou sem teste ou sem correção. Diga como a pessoa pode conferir e se a correção está só no computador ou se a versão publicada já contém o ajuste.
