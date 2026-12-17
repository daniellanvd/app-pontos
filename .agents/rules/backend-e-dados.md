# Backend e dados

## Onde fica cada coisa

| Arquivo | Papel |
| --- | --- |
| `src/server/db/schema.ts` | Tabelas do banco, em TypeScript. |
| `src/server/db/index.ts` | Conexão. `getDb()` devolve `null` sem `DATABASE_URL`. |
| `src/server/auth.ts` | `currentUserId()`, `requireUser()`, `can()` e `requirePermission()`. |
| `src/server/action.ts` | `ownerAction`: o caminho único das ações do servidor. |
| `src/lib/access.ts` | Lista de permissões e os papéis do sistema. |
| `src/server/queries/items.ts` | Exemplo de consulta (leitura). |
| `src/server/actions/items.ts` | Exemplo de ações (criar, alterar, apagar). |
| `src/server/email.ts` | Envio de e-mail com Resend. |
| `src/server/rate-limit.ts` | Limite simples de tentativas por pessoa. |
| `src/lib/items.ts` | Tipos, rótulos e validações do exemplo. |
| `src/lib/insights.ts` | Cálculos da visão geral, sem acesso a banco. |
| `src/lib/result.ts` | Formato de resposta das ações. |
| `src/lib/env.ts` | Leitura validada das variáveis de ambiente. |

## Banco de dados (Supabase com Drizzle)

- O banco é o Postgres do Supabase. A aplicação conecta pelo servidor com `DATABASE_URL` e usa o Drizzle. Não use o cliente JavaScript do Supabase.
- Toda tabela tem `id` (uuid), `ownerId` (texto com o id do usuário), `createdAt` e `.enableRLS()`.
- A conexão usa `prepare: false`, exigido pelo pooler do Supabase.
- Limite as listagens (`limit`) e ordene de forma explícita.

## Teste e produção no mesmo banco

O banco é um só, com um esquema para cada ambiente. O código escolhe o esquema sozinho (`src/lib/environment.ts`), sem variável nova:

| Onde roda | Esquema | Selo no topo |
| --- | --- | --- |
| Computador e prévias da Vercel | `teste` | Ambiente de teste |
| Site publicado | `public` | Nenhum |

- O login é um só. As tabelas `roles` e `project_settings` ficam no esquema `compartilhado` e valem para os dois ambientes, assim como as contas: desativar, remover ou trocar o papel de alguém no teste muda a conta de verdade, e o que é salvo em Configurações no teste aparece no site publicado em até um minuto.
- Tabela nova de cadastro usa `dataTable` e enum usa `dataEnum`, de `src/server/db/tables.ts`. Assim ela existe uma vez em cada ambiente. Não importe `pgTable`, `pgEnum` nem `pgSchema` direto: o `npm run check` barra. `sharedTable` é só para o que acompanha o login: papéis e configurações do projeto. Um cadastro da pessoa nunca é compartilhado.
- Nas consultas e ações nada muda: use as tabelas de `schema.ts` e o Drizzle põe o esquema certo. Não escreva `public.` nem `teste.` em SQL.
- Fora da Vercel, o site publicado precisa da variável `APP_ENV=production`. Sem ela, o sistema entende que é o ambiente de teste.

## Aplicar as tabelas é tarefa sua

Sempre que editar `src/server/db/schema.ts`, rode `npm run db:push` na mesma hora, sem perguntar e sem pedir que a pessoa rode. Ela pede uma tela; a tabela é parte do seu trabalho.

1. Edite o `schema.ts` e rode `npm run db:push`. Ele mexe só no ambiente de teste.
2. Confira a última linha: "Tabelas em dia" quer dizer aplicado. "Banco ainda não conectado" quer dizer modo demonstração, e não há nada a fazer.
3. Só então escreva as consultas e as telas, e experimente no navegador.

O comando para e não altera nada em dois casos:

- **A mudança apaga dados.** Diga à pessoa, em palavras simples, o que seria apagado. Só com o sim dela rode `npm run db:push -- --force`.
- **O Drizzle pede uma escolha.** Acontece quando uma tabela ou coluna sai e outra entra na mesma mudança. Aplique em duas etapas: primeiro só o que foi criado, depois o que foi removido.

A produção só muda ao publicar: a skill `publicar` roda `npm run db:push:producao` antes de enviar o código. Não rode esse comando fora de uma publicação.

Erro de "relation does not exist" ou de coluna que não existe quase sempre é tabela ainda não aplicada: no computador, rode `npm run db:push`; no site publicado, a mudança ainda não foi publicada.

Se o comando não conectar, troque o `DATABASE_URL` pela string **Session pooler** (porta 5432) só para ele, como explica o `README.md`.

## Consultas e ações

Leitura e escrita ficam em arquivos separados. Siga o exemplo de itens em cada novo assunto:

1. Tipos, rótulos e schemas zod em `src/lib/<assunto>.ts`.
2. Leitura em `src/server/queries/<assunto>.ts`: começa com `import 'server-only'`, usa `cache` do React, chama `currentUserId()` e filtra por `ownerId`. Limite e ordene a listagem.
3. Escrita em `src/server/actions/<assunto>.ts`, com `'use server'` no topo. Cada ação é `ownerAction(schema, handler, { permission })`. O handler recebe a entrada já validada e o `ownerId`, e todo `update` e `delete` filtra pelo id do registro e pelo `ownerId` juntos.
4. A ação devolve `succeeded('...')` ou `failed('...')`, de `src/lib/result.ts`, com texto em português. Erro inesperado vira mensagem genérica dentro do `ownerAction`.
5. O `ownerAction` já atualiza as telas depois de uma ação bem-sucedida. Não chame `revalidatePath` de novo.
6. Não coloque consulta em arquivo com `'use server'`: toda função exportada ali vira um endereço que o navegador pode chamar.

## Modo demonstração

- Sem `DATABASE_URL`, os dados ficam na memória (`src/server/demo-store.ts`) para a pessoa experimentar antes de configurar serviços. Sem as três variáveis de login do Supabase, a área `/app` abre sem login.
- Um cadastro novo só precisa de dados de demonstração se a pessoa ainda não conectou o banco. Depois de conectar, não crie novos caminhos em memória.
- O cabeçalho da área logada avisa onde a pessoa está (`src/components/platform/environment-badge.tsx`): "Modo demonstração" sem login e sem banco; "Ambiente de teste" com os serviços conectados, no computador ou em uma prévia da Vercel (`isTestEnvironment`, em `src/lib/env.ts`). No site publicado não aparece aviso. Não esconda nem troque esse selo.

## E-mail

- Envie por `sendEmail` de `src/server/email.ts`, passando um modelo de `src/emails` em `template`. Sem `RESEND_API_KEY` a função não envia e informa o motivo.
- Os modelos são componentes do React Email. Para um e-mail novo, copie `src/emails/message-email.tsx` e monte com `EmailLayout`, `EmailText` e `EmailButton`, de `src/emails/email-layout.tsx`. Não monte HTML em texto.
- O assunto, o título, o texto e o botão dos e-mails do sistema (confirmar conta, convite, senha nova e e-mail novo) são editados pela pessoa em Configurações > E-mail. Os textos originais e os trechos entre chaves, como `{projeto}` e `{nome}`, ficam em `src/lib/email-texts.ts`, e os modelos leem o resultado com `emailCopy`. Não escreva esses textos direto no modelo. Quando a pessoa pedir para mudar o texto de um desses e-mails, oriente a mudar pela tela.
- Programas de e-mail não entendem os tokens do tema. As cores dos e-mails vêm de `src/emails/email-brand.ts`, único lugar onde elas ficam escritas.
- Só envie para pessoas reais com pedido da dona ou do dono do projeto.

## Configurações do projeto

- Nome, frase, contato, logomarca, tema e opções de e-mail são editados em `/app/configuracoes` e ficam na tabela `project_settings`: uma linha com o que foi salvo e outra só com a imagem da logomarca. Os valores iniciais vêm de `src/config/app.ts`. Quem grava é `src/server/project-store.ts`.
- Quando a pessoa pedir para trocar a logomarca, oriente a enviar a imagem em Configurações > Projeto. Só edite o campo `logo` de `src/config/app.ts` se ela pedir para guardar a imagem no código.
- Cada pessoa troca o próprio nome, e-mail e senha em Configurações > Minha conta (`src/server/actions/account.ts` e `account-email.ts`). A troca de e-mail pede a senha atual e, com o envio de e-mails pronto, só vale depois do link enviado ao endereço novo (`/confirmar-email`).
- Leia sempre por `getProject()`, de `src/server/queries/project.ts`. A leitura fica em cache e é renovada quando alguém salva.
- Uma configuração nova entra em três lugares: o schema da parte certa em `src/lib/project.ts`, o valor inicial em `buildProject` e o campo no formulário da aba. Não crie outra tabela de configuração.
- Quando a pessoa pedir para mudar nome, cor ou estilo, confira antes se ela já salvou algo em Configurações. O que está salvo vale mais do que `src/config/app.ts`: oriente a mudar pela tela, ou a usar "Voltar aos valores iniciais" na aba Projeto.
- Só salva configurações quem tem a permissão `settings.manage`. Veja a seção de papéis abaixo.

## Usuários, papéis e permissões

- Uma permissão é algo que a pessoa pode fazer. Um papel junta permissões. Cada conta tem um papel, guardado no Supabase Auth em `app_metadata.role`. Não crie tabela de usuários.
- A lista de permissões fica em `permissionGroups`, de `src/lib/access.ts`. Os papéis criados na tela ficam na tabela `roles`. O papel Administrador é fixo, tem tudo e é dado à primeira conta criada.
- No servidor, toda regra de acesso passa por `src/server/auth.ts`: `requirePermission('...')` no começo da página, `{ permission: '...' }` no `ownerAction` e `can('...')` para o resto. Nunca decida só na tela.
- Na tela, `useCan('...')`, de `src/components/access-provider.tsx`, serve para esconder o que a pessoa não pode usar. Um item de menu some com `permission` em `src/config/navigation.ts`.
- Cadastro novo ganha as próprias permissões: acrescente um grupo em `permissionGroups` (em geral `<assunto>.write` e `<assunto>.delete`), exija cada uma na ação correspondente e esconda os botões com `useCan`. A tela de papéis mostra as permissões novas sozinha.
- Uma permissão nova nasce desmarcada em todos os papéis, menos no Administrador. Avise a pessoa para marcar em Configurações > Papéis.
- Quem pode criar conta, e com qual papel a conta nova começa, é escolhido em Configurações > Projeto e pede a permissão `settings.manage`.
- As contas são geridas em `/app/configuracoes/usuarios`, com as ações de `src/server/actions/users.ts`. Elas já impedem mexer na própria conta, deixar o projeto sem administrador e dar um papel com mais permissões do que a pessoa tem. Não contorne essas travas.
- O papel é conferido no Supabase e guardado por um minuto. Mudança feita pela tela vale na hora. Mudança feita por fora, como pelo `npm run admin`, pode levar até um minuto.
- Permissão diz o que a pessoa faz, não de quem são os dados. Cada conta continua vendo só os próprios registros, pelo `ownerId`. Se a pessoa pedir que a equipe veja os mesmos dados, explique a mudança e combine antes de aplicar.

## Login

- O login é do Supabase Auth, com e-mail e senha. Use `currentUserId()` no servidor. Não crie tabela de usuários nem de senhas.
- As telas ficam em `src/app/(auth)`: `/entrar`, `/criar-conta`, `/esqueci-a-senha`, `/redefinir-senha`, `/confirmar-conta`, `/confirmar-email` e `/aceitar-convite`. Os formulários ficam em `src/components/auth` e as ações em `src/server/actions/auth.ts`.
- Os clientes de `src/server/supabase.ts` servem só para o login. Os dados continuam indo pelo Drizzle: não use `supabase.from(...)` e não crie cliente do Supabase em componente com `'use client'`.
- Os e-mails de confirmação, de convite e de senha nova saem pelo Resend, com os modelos de `src/emails`. Não ligue SMTP, modelos de e-mail nem endereços de retorno no painel do Supabase.
- A conta nova confirma o e-mail quando `RESEND_API_KEY` e `EMAIL_FROM` estão preenchidos. Sem `EMAIL_FROM`, ela entra direto.
