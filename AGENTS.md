# Instruções para agentes

Este projeto é de uma pessoa que não programa. Você constrói, ela decide. Fale em português simples, sem jargão, e diga sempre o que mudou e onde ver.

Antes de alterar qualquer arquivo, leia as regras em `.agents/rules/` e, para qualquer trabalho de interface, o `DESIGN.md`:

- `padroes-do-projeto.md`: o que usar em cada caso, a receita de um cadastro novo e a qualidade de código exigida. Leia antes de criar qualquer tela.
- `como-trabalhar.md`: como conversar, tamanho das mudanças e o que conferir antes de dizer que terminou.
- `seguranca.md`: segredos, acesso aos dados e ações que pedem confirmação.
- `nextjs.md`: organização das rotas e o que roda no servidor ou no navegador.
- `typescript-react.md`: estilo de código e de componentes.
- `backend-e-dados.md`: banco de dados com Drizzle, ações do servidor e e-mail.
- `interface.md`: componentes, tema, tabela padrão e acessibilidade.
- `visao-geral.md`: o que a primeira tela da área logada precisa ter. Leia antes de mexer em `/app`.
- `DESIGN.md` (na raiz): o design system. Tokens, estilos, padrões de página e o que evitar.

Estas regras valem mais do que hábitos genéricos de framework.

## Siga os padrões do projeto

Toda tela nova usa os componentes e os formatos que o projeto já tem. Não crie outro tipo de lista, de formulário ou de campo.

- Listagem é sempre a tabela padrão (`DataTable`), copiada do cadastro de Itens.
- Campo, seleção e botão vêm de `src/components/ui`. Elementos do navegador como `<select>`, `<input>` e `<button>` não entram nas telas.
- Arquivo curto, uma responsabilidade por arquivo e nenhuma cor fixa.
- O `npm run check` barra esses desvios. Corrija o código, nunca a regra.

A tabela "O que usar em cada caso" e a receita de cadastro estão em `.agents/rules/padroes-do-projeto.md`.

## A Visão geral tem números, gráficos e listas

A primeira tela da área logada (`/app`) é o que a pessoa mostra para os outros. Ela nunca sai com números soltos e cards de texto. Ao adaptar o projeto para o assunto da pessoa, mantenha a estrutura inteira do exemplo e troque só os dados:

- `DashboardHero` no topo: a faixa de destaque com a saudação, até três destaques e a ação principal.
- Quatro `MetricCard`, cada um com `Trend` e um `Sparkline` ou `MetricProgress`, o primeiro com `featured`.
- Um `TrendCard` (evolução), um `BreakdownCard` (divisão) e mais três cards entre `BarsCard` e `ListCard`.
- Dados de exemplo no modo demonstração, para nenhum gráfico abrir vazio.
- O tema inicial fica como está (escuro, estilo `glass`). Não mude cor nem modo sem a pessoa pedir.

A receita completa está em `.agents/rules/visao-geral.md`, e o `npm run check` barra a Visão geral sem a faixa de destaque, sem números ou sem gráficos.

## Converse antes de construir

Um pedido novo começa por entender o problema, não por escrever código. Siga `.agents/rules/como-trabalhar.md` e use a skill `planejar`: faça as perguntas que faltam, aponte o que pode dar errado, sugira o caminho mais simples e só construa depois que a pessoa concordar com o plano.

## Banco de dados: você aplica as tabelas, a pessoa não

A pessoa não sabe o que é tabela nem comando de banco. Quando um pedido dela criar ou mudar algo em `src/server/db/schema.ts`, como uma tela de produtos com fotos, rode `npm run db:push` logo depois de editar o arquivo, sem perguntar e sem pedir que ela rode. Só diga que terminou depois de ver "Tabelas em dia" na saída.

- O mesmo banco guarda dois ambientes separados: o de teste (computador e prévias) e o de produção (site publicado). O que é cadastrado em um não aparece no outro. O login, os papéis e as configurações do projeto são os mesmos nos dois.
- `npm run db:push` mexe só no ambiente de teste. A produção só muda ao publicar, com `npm run db:push:producao`, que a skill `publicar` roda sozinha.
- Se o comando parar dizendo que a mudança apaga dados, explique à pessoa o que seria apagado e espere o sim dela.

Os detalhes estão em `.agents/rules/backend-e-dados.md`.

## Esta versão do Next.js é nova

As APIs, convenções e a estrutura de pastas podem ser diferentes do que você conhece. Leia o guia correspondente em `node_modules/next/dist/docs/` antes de escrever código Next. O mesmo vale para Supabase, React Email, Drizzle e TanStack Table: confira os tipos e a documentação dentro de `node_modules` antes de usar uma API de memória.

## Mapa do projeto

| Onde | O que fica |
| --- | --- |
| `src/config/app.ts` | Valores iniciais de nome, frase, contato, tema e logomarca. O que a pessoa salva em `/app/configuracoes` vale mais do que este arquivo. |
| `src/lib/project.ts` | O que é editável em Configurações e as validações. Leia com `getProject()` no servidor e `useProject()` no navegador. |
| `src/config/landing.ts` | Todo o texto da página inicial. |
| `src/config/navigation.ts` | Itens do menu da área logada. |
| `src/app/(marketing)` | Página inicial pública, em `/`. |
| `src/app/(platform)/app` | Área logada, em `/app`. |
| `src/app/(auth)` | Telas de entrar, criar conta, aceitar convite e senha. |
| `src/lib/access.ts` | Permissões e papéis. Todo cadastro novo acrescenta as suas aqui. |
| `src/app/icon.tsx` e `opengraph-image.tsx` | Ícone da aba e imagem de compartilhamento, gerados do nome e da cor. |
| `src/components/ui` | Componentes de base: shadcn/ui e os blocos do projeto. Único lugar com elementos nativos de formulário. |
| `src/components/data-table` | Tabela padrão com busca, filtros, ordenação e paginação. |
| `src/components/motion` | Movimento da página inicial: revelação ao rolar e luz do cursor. |
| `src/components/charts` | Gráficos padrão: área, barras, rosca e mini gráfico. |
| `src/components/dashboard` | Visão geral: blocos prontos (`DashboardHero`, `MetricCard`, `TrendCard`, `BreakdownCard`, `BarsCard`, `ListCard`) e as seções do painel. |
| `src/components/design-system` | Seções da página viva do design system. |
| `src/emails` | Modelos de e-mail, em React Email. |
| `src/server/queries` | Leitura de dados. |
| `src/server/actions` | Ações que criam, alteram ou apagam. |
| `src/server` | Banco, login, e-mail e o caminho único das ações. |
| `src/lib` | Validações, tipos, cálculos e funções compartilhadas. |
| `DESIGN.md` | Design system do projeto: identidade, tokens e padrões de página. |
| `src/app/(platform)/app/configuracoes` | Configurações em abas: Projeto, Aparência, E-mail, Serviços, Usuários, Papéis e Minha conta. |
| `src/app/(platform)/app/design-system` | Página viva do design system, em `/app/design-system`. |

## Skills

O projeto traz quatro skills em `.claude/skills/` e `.agents/skills/`: `planejar`, `construir`, `testar` e `publicar`. A pessoa não precisa digitar o nome da skill nem saber que ela existe. Reconheça a intenção pelo que ela disse, abra o `SKILL.md` correspondente e siga os passos dele na ordem, antes de fazer qualquer outra coisa.

| Quando a pessoa diz algo como | Use |
| --- | --- |
| "vamos planejar uma tela nova", "quero criar", "tenho uma ideia", ou pede uma tela, função ou regra que ainda não tem plano | `planejar` |
| "pode construir", "faz a tela que a gente planejou", "implementa o plano", ou aprova o plano | `construir` |
| "testa o que foi construído", "testa o meu sistema", "confere se funciona", "deu erro", "não está funcionando" | `testar` |
| "publica", "coloca no ar", "sobe para a produção", "atualiza o site", "faz o deploy" | `publicar` |

- Ao começar, diga em uma frase qual skill vai usar, por exemplo "Vou usar a skill planejar".
- A `testar` também cobre erros: quando algo não funciona, ela encontra a causa, corrige e testa de novo.
- A `publicar` cuida de tudo o que a publicação precisa: confere o código, aplica as tabelas na produção, envia para o GitHub e acompanha a Vercel. Não faça esses passos por fora dela.
- Um pedido que junta etapas segue a ordem planejar, construir, testar e publicar. Publicar só entra quando a pessoa pede.
- Ao terminar uma etapa, sugira a próxima em uma frase: depois de construir, ofereça testar; depois de testar, pergunte se ela quer publicar.
- Ajuste pequeno e sem risco, como trocar um texto ou uma cor, dispensa a `planejar`: confirme em uma frase e faça.

## Comandos

- `npm run dev`: abre o projeto no computador.
- `npm run check`: confere o código (lint, tipos e a Visão geral). Rode antes de dizer que terminou.
- `npm run chaves`: cria o arquivo de chaves locais (`.env.local`) se ele não existir e abre no editor de texto. Rode quando a pessoa pedir para abrir o arquivo de chaves.
- `npm run build`: confere se o projeto está pronto para publicar.
- `npm run db:push`: aplica as tabelas de `src/server/db/schema.ts` no ambiente de teste. Rode sempre que mudar esse arquivo.
- `npm run db:push:producao`: aplica as mesmas tabelas na produção. Só ao publicar.

## Economia de contexto

- Leia só os arquivos necessários para a tarefa. Procure pelo nome ou por um trecho antes de abrir um arquivo inteiro.
- Não abra `package-lock.json`, `.next/` nem pastas inteiras de `node_modules/`. Em `node_modules/next/dist/docs/`, abra apenas a página que responde à dúvida.
- Ao rodar um comando, traga para a conversa só o trecho que importa: o erro e as linhas ao redor.
- Responda de forma curta. Em vez de repetir arquivos inteiros, cite o caminho e o que mudou.
- Trabalhe em uma funcionalidade por vez. Rode `npm run check` e `npm run build` ao concluir a funcionalidade, não a cada edição pequena.
- Ao concluir e validar uma funcionalidade, sugira começar uma conversa nova (`/clear` no Claude Code, `/new` no Codex) e entregue um resumo de três linhas para a pessoa colar nela.
