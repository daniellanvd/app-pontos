# Segurança

## Segredos

- Chaves e senhas ficam somente em `.env.local`, no computador, e nas variáveis de ambiente da hospedagem. Nunca em código, README, commit, issue ou mensagem.
- `.env.local` não vai para o Git. Mantenha `.env.example` com os nomes das variáveis e sem valores.
- Só use o prefixo `NEXT_PUBLIC_` em valores que podem aparecer no navegador. `DATABASE_URL`, `SUPABASE_SECRET_KEY` e `RESEND_API_KEY` nunca recebem esse prefixo.
- Leia variáveis de ambiente por `src/lib/env.ts`. Não importe esse arquivo em componentes com `'use client'`.
- Não peça para a pessoa colar chaves na conversa. Oriente a colocar o valor em `.env.local`.
- Não escreva chaves, tokens ou senhas em logs.

## Arquivo de chaves

- Quando a pessoa falar em "arquivo de chaves" ou "arquivo de chaves locais", ela está falando do `.env.local`.
- Se pedir para abrir, rode `npm run chaves`. Se o arquivo ainda não existe, o comando cria a partir de `.env.example`. Se já existe, ele não apaga nada: só acrescenta no final os nomes que faltarem. Depois abre no editor de texto do computador.
- O comando lista os nomes que ainda estão sem valor. Use essa lista para dizer à pessoa o que falta e em qual linha colar cada valor. Não abra o arquivo para ler os valores e não mostre nenhum deles na conversa.
- Se o comando for bloqueado, peça a permissão para rodar fora da área restrita e tente de novo. Se o editor não abrir, diga que o arquivo `.env.local` fica na pasta principal do projeto.
- Uma chave nova do projeto entra primeiro em `.env.example`, só com o nome e um comentário dizendo onde achar o valor. O `npm run chaves` leva esse nome para o arquivo da pessoa.
- Nunca peça o valor na conversa nem mostre o conteúdo do arquivo.
- Quando a pessoa disser que salvou, reinicie o projeto e confira em `/app/configuracoes`.

## Acesso aos dados

- Toda ação do servidor é criada com `ownerAction` (`src/server/action.ts`). Ele exige usuário, confere a permissão, valida a entrada com zod e entrega o id do dono. Não escreva uma ação sem ele.
- Ação que cria, altera ou apaga leva a permissão do assunto: `ownerAction(schema, handler, { permission: 'items.write' })`. Página restrita começa com `requirePermission('...')`. Esconder o botão na tela não protege nada.
- Toda consulta em `src/server/queries` começa por `currentUserId()` e filtra pelo dono do registro (`ownerId`). Nunca confie em um id de usuário enviado pelo navegador.
- Ao alterar ou apagar, o filtro leva o id do registro e o `ownerId` juntos.
- Toda tabela nova usa `.enableRLS()` no schema do Drizzle. Isso fecha a API pública do Supabase. A aplicação acessa o banco pelo servidor, com `DATABASE_URL`.
- Perfis diferentes são papéis: use as permissões de `src/lib/access.ts` e a tela de Configurações > Papéis, sem criar outro esquema. Se a regra mudar de quem são os dados (por exemplo, gerente vê tudo), implemente em `src/server` e explique para a pessoa quem vê o quê antes de aplicar.
- Nunca dê o papel de administrador a uma conta nem mude o papel de alguém sem a pessoa pedir.

## Entrada de dados

- Valide no servidor, com zod, tudo o que chega do navegador: formulários, parâmetros de URL e corpo de requisições. A validação no navegador é só conveniência.
- Use schemas estritos e limite o tamanho dos textos.
- Não monte SQL concatenando texto. Use o Drizzle.
- Não use `dangerouslySetInnerHTML` com conteúdo vindo de pessoas.
- Ao montar e-mails, escape os valores vindos de pessoas, como em `src/server/email.ts`.

## Privacidade

- Não registre dados pessoais em logs (nome, e-mail, telefone, documentos).
- Guarde somente os dados de que a função precisa.
- Mensagens de erro para a pessoa são simples e não revelam detalhes internos.

## Cabeçalhos e abuso

- `next.config.ts` envia os cabeçalhos de segurança em todas as respostas. Não remova nenhum. A política de conteúdo ainda não restringe scripts: o motivo e o próximo passo estão no comentário do arquivo.
- Ação que envia e-mail, mensagem ou chama serviço pago passa por `allowAttempt` (`src/server/rate-limit.ts`). O limite é por processo: serve contra repetição e abuso leve, não substitui a proteção da hospedagem.
- Parâmetros de URL são entrada de pessoas. Limite o tamanho e use somente como texto, como em `src/app/(platform)/app/itens/page.tsx`.

## Antes de publicar

Confira cada item e diga à pessoa o resultado:

1. `npm run check` e `npm run build` passam.
2. `git status` não mostra `.env.local` nem outro arquivo com chave. Procure por chaves no código com uma busca por `sb_secret_`, `re_` e `postgres://`.
3. Nenhuma variável secreta usa o prefixo `NEXT_PUBLIC_`.
4. O login está conectado. Sem as três variáveis de login do Supabase, a área `/app` fica aberta para qualquer pessoa.
5. Toda tabela do schema tem `.enableRLS()` e toda consulta de dados da pessoa filtra por `ownerId`. A exceção é `project_settings`, que vale para o projeto inteiro e só é gravada por quem o administra.
6. Com dois usuários diferentes, um não vê nem altera os registros do outro.
7. As variáveis de ambiente estão cadastradas na hospedagem, incluindo `EMAIL_FROM` com um remetente de domínio verificado. Sem ele, a conta nova não confirma o e-mail e qualquer pessoa se cadastra com um endereço que não é dela.
8. A página inicial não promete o que o sistema ainda não faz e não tem número ou depoimento inventado.

## Ações que pedem confirmação

Pergunte antes de:

- apagar registros, tabelas ou colunas;
- rodar `npm run db:push -- --force` ou `npm run db:push:producao -- --force`, que só são necessários quando a mudança apaga dados;
- rodar `npm run db:push:producao` fora de uma publicação;
- trocar chaves, domínio ou configurações do Supabase, do Resend ou da hospedagem;
- enviar e-mail para pessoas reais;
- publicar sem pedido. Quando a pessoa pede para publicar, o pedido já é a confirmação: siga a skill `publicar` até o fim.
