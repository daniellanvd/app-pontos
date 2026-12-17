# Meu projeto

Base de aplicação com página inicial, área logada, tabela de cadastros e configurações. Feita com Next.js, shadcn/ui, Tailwind, Supabase (login e banco de dados) com Drizzle, e Resend com React Email (e-mail).

## Como rodar

1. Instale o Node.js 26 (versão LTS atual).
2. Na pasta do projeto, rode `npm ci` e depois `npm run dev`.
3. Abra o endereço que aparece no terminal, normalmente `http://localhost:3000`.

Sem nenhuma chave configurada, o projeto abre em **modo demonstração**: a página inicial e a área em `/app` funcionam com itens de exemplo guardados na memória. Você pode criar, alterar e excluir à vontade. Os exemplos voltam ao reiniciar.

O topo da área logada avisa onde você está: **Modo demonstração** enquanto não há login nem banco, e **Ambiente de teste** quando os serviços já estão conectados e você está no seu computador ou em uma prévia da Vercel. No site publicado o aviso não aparece.

O que você cadastra no ambiente de teste fica separado do site publicado, no mesmo banco. Veja "Teste e produção" mais abaixo.

## Onde personalizar

O jeito mais simples é pela própria tela: em **Configurações** (`/app/configuracoes`), quem administra o projeto edita e salva sem mexer em código.

| Aba | O que dá para mudar |
| --- | --- |
| Projeto | Nome, frase, e-mail de contato, logomarca e quem pode criar conta. |
| Aparência | Cor, estilo, fonte e modo inicial, com prévia na hora. |
| E-mail | Nome do remetente, endereço de resposta e assinatura, com a prévia de cada e-mail. |
| Serviços | O que já está conectado: login, banco e e-mail. |
| Usuários | Quem tem conta, o papel de cada pessoa e os convites. |
| Papéis | O que cada papel pode fazer. Crie os seus e marque as permissões. |
| Minha conta | Seu nome, sua senha e o seu papel. |

Cada aba aparece só para quem tem a permissão dela. O que é salvo fica nas tabelas `project_settings` e `roles` do banco, que o agente cria ao conectar o banco. Sem banco, as mudanças valem até o projeto reiniciar.

### Usuários, papéis e permissões

- **A primeira conta criada entra como Administrador.** Ela tem todas as permissões e esse papel não pode ser alterado.
- **As contas seguintes** entram com o papel escolhido em Configurações > Projeto (o padrão é Membro). Lá você também pode fechar o cadastro e deixar só por convite.
- **Convite:** em Usuários, clique em Convidar pessoa, informe o e-mail e o papel. Com o Resend conectado, ela recebe o e-mail. Sem ele, você copia o link e envia por onde quiser.
- **Papel:** junta permissões, como "Criar e alterar itens" ou "Usuários e papéis". Em Papéis você cria quantos quiser.
- **Desativar ou remover:** a conta desativada deixa de entrar na hora e pode ser reativada. A removida é apagada de vez, mas o que ela cadastrou continua no banco.
- Ninguém muda o próprio papel, e o projeto nunca fica sem uma conta administradora ativa.

Se ninguém conseguir mais entrar como administrador, rode `npm run admin -- email@dela.com` para dar esse papel a uma conta. A mudança aparece em até um minuto.

Os arquivos abaixo guardam os valores iniciais e o que não tem tela:

| Arquivo | O que muda |
| --- | --- |
| `src/config/app.ts` | Valores iniciais de nome, frase, contato, tema e logomarca. O que for salvo em Configurações vale mais do que este arquivo. |
| `src/config/landing.ts` | Todo o texto da página inicial. |
| `src/config/navigation.ts` | Itens do menu da área logada. |

O tema tem quatro escolhas, na aba Aparência ou em `src/config/app.ts`:

- `color`: a cor principal, em hexadecimal, como `#5b47b3`.
- `style`: `clean` (superfícies sólidas), `gradient` (degradês da cor nos destaques) ou `glass` (transparência com desfoque).
- `mode`: `light` ou `dark`. É o modo inicial. Cada pessoa pode alternar no botão de sol e lua.
- `font`: `modern` (Geist), `friendly` (Nunito) ou `elegant` (títulos em Playfair Display).

A logomarca é enviada em Configurações > Projeto: escolha a imagem (de preferência com fundo transparente) e ela passa a aparecer no menu, na página inicial e nas telas de login. Dá para trocar, remover e escolher se o nome do projeto aparece ao lado. Sem logomarca, o projeto mostra a inicial do nome na cor do tema. O campo `logo` de `src/config/app.ts` continua existindo como valor inicial, para quem preferir guardar a imagem em `public/`.

## Estrutura

```
src/
  app/
    (marketing)/         página inicial, em /
    (platform)/app/      área logada, em /app
    (auth)/              telas de entrar, criar conta e senha
  components/
    ui/                  componentes shadcn/ui
    auth/                formulários das telas de login
    charts/              gráficos de área, barras, rosca e mini gráfico
    dashboard/           visão geral: cards de número e variação
    data-table/          tabela com busca, filtros, ordenação e paginação
    marketing/           seções da página inicial
    platform/            menu lateral, cabeçalho e avisos da área logada
    items/               exemplo de cadastro
  config/                nome, tema, textos e menu
  emails/                modelos de e-mail, em React Email
  server/
    queries/             leitura de dados
    actions/             ações que criam, alteram ou apagam
    db/                  tabelas e conexão com o banco
  lib/                   validações, cálculos e funções compartilhadas
DESIGN.md                design system: cores, estilos e padrões de tela
```

O cadastro de Itens (`/app/itens`) é o exemplo a copiar para criar os seus próprios cadastros.

## Conectar os serviços

Rode `npm run chaves`, ou peça ao agente para abrir o arquivo de chaves locais: o comando cria o `.env.local` a partir do `.env.example` e abre no editor de texto. Preencha conforme os passos abaixo. Reinicie o `npm run dev` depois de cada alteração. A tela `/app/configuracoes` mostra o que já está conectado.

Nunca envie o arquivo `.env.local` para o GitHub nem cole as chaves em conversas.

### 1. Login e banco de dados com Supabase

Um único projeto do Supabase cuida do login e guarda os dados, tanto os de teste quanto os do site publicado.

1. Crie uma conta em [supabase.com](https://supabase.com) e um projeto. Guarde a senha do banco.

**Login**

2. No projeto, clique em **Connect** e copie o endereço do projeto para `NEXT_PUBLIC_SUPABASE_URL`.
3. Em **Project Settings > API Keys**, copie as duas chaves. Se ainda não existirem, crie ali mesmo:
   - a chave publicável (`sb_publishable_...`) vai em `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`;
   - a chave secreta (`sb_secret_...`) vai em `SUPABASE_SECRET_KEY`.
4. Reinicie o projeto. A área `/app` passa a pedir login, com e-mail e senha, nas telas `/entrar` e `/criar-conta`.

As três variáveis de login andam juntas: com uma em branco, o projeto avisa qual falta em vez de abrir sem login. Não é preciso mudar mais nada no painel do Supabase.

**Banco de dados**

5. Clique em **Connect** e copie a string de conexão **Transaction pooler** (porta 6543).
6. Cole em `DATABASE_URL` no `.env.local`, trocando `[YOUR-PASSWORD]` pela senha do banco.
7. Rode `npm run db:push` para criar as tabelas do ambiente de teste. Trabalhando com um agente, ele roda esse comando sozinho.
8. Reinicie o projeto. Os itens passam a ficar guardados no seu banco, separados por usuário.

Se o `npm run db:push` não conseguir conectar, use a string **Session pooler** (porta 5432) só para esse comando e volte para a Transaction pooler em seguida.

**Teste e produção**

O mesmo banco guarda dois ambientes, e um não enxerga os dados do outro:

| Onde você está | Onde os dados ficam | Selo no topo |
| --- | --- | --- |
| No seu computador ou em uma prévia da Vercel | Esquema `teste` | Ambiente de teste |
| No site publicado | Esquema `public` | Nenhum |

- As chaves são as mesmas nos dois lugares. O sistema escolhe o ambiente sozinho.
- O login é um só: a mesma conta entra no teste e no site publicado. Por isso, desativar, remover ou trocar o papel de uma pessoa no teste vale também para o site publicado.
- As configurações do projeto (nome, logomarca, aparência, textos de e-mail e quem pode criar conta) e os papéis também são os mesmos nos dois, no esquema `compartilhado`. Você configura uma vez. O que é salvo no teste aparece no site publicado em até um minuto.
- Separados ficam os cadastros: itens e tudo o que você criar depois.
- As tabelas ficam em `src/server/db/schema.ts`. Quando o agente cria ou muda uma tabela, ele mesmo roda `npm run db:push`, que aplica no teste. A produção recebe as mesmas tabelas ao publicar, com `npm run db:push:producao`. Os dados de teste nunca são copiados para a produção.
- No painel do Supabase, em **Table Editor**, troque o esquema no seletor do alto para ver `teste`, `public` ou `compartilhado`. O comando `npm run db:studio` abre uma tela com os dados de teste.
- Hospedando fora da Vercel, cadastre `APP_ENV=production` no site publicado. Sem essa variável, o sistema entende que está no ambiente de teste.

### 2. E-mail com Resend

1. Crie uma conta em [resend.com](https://resend.com) e uma chave em **API Keys**.
2. Cole em `RESEND_API_KEY` no `.env.local`.
3. Para enviar a outras pessoas, verifique um domínio no Resend e preencha `EMAIL_FROM` com um endereço desse domínio. Sem isso, o Resend só entrega para o e-mail da sua própria conta.
4. Reinicie o projeto e use o botão **Enviar e-mail de teste** em `/app/configuracoes`.

Os e-mails do login também saem pelo Resend:

| O que está preenchido | O que o login passa a fazer |
| --- | --- |
| Nada | A conta nova entra direto. Não existe "Esqueci a senha". |
| `RESEND_API_KEY` | Aparece o "Esqueci a senha" na tela de entrar. |
| `RESEND_API_KEY` e `EMAIL_FROM` | Cada conta nova confirma o e-mail antes de entrar. |

Os modelos ficam em `src/emails`, feitos com [React Email](https://react.email). O assunto e o texto dos e-mails do sistema são editados em Configurações > E-mail, com a prévia ao lado. Para criar um e-mail novo, copie `message-email.tsx`.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o projeto no computador. |
| `npm run check` | Confere o código (lint e tipos). |
| `npm run build` | Confere se o projeto está pronto para publicar. |
| `npm run db:push` | Aplica as tabelas do schema no ambiente de teste. |
| `npm run db:push:producao` | Aplica as mesmas tabelas na produção. Faz parte de publicar. |
| `npm run db:generate` | Gera arquivos de migração em `drizzle/`. |
| `npm run db:studio` | Abre uma tela para ver os dados de teste. |
| `npm run admin -- email` | Dá o papel de administrador a uma conta. |

## Publicar na Vercel

1. Crie um repositório no seu GitHub e envie o código.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Em **Environment Variables**, cadastre as mesmas variáveis do `.env.local`.
4. Rode `npm run db:push:producao` para criar as tabelas da produção.
5. Publique. O login já funciona no endereço que a Vercel entrega. Para usar um domínio próprio, siga os registros DNS indicados pela Vercel.
6. Anote o endereço do site em `docs/publicacao.md`.

Depois da primeira vez, basta dizer "publicar" ao agente. Ele confere o projeto, aplica as tabelas novas na produção, envia para o GitHub e acompanha a Vercel até a versão nova responder.

- [Conectar um domínio na Vercel](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
- [Verificar um domínio no Resend](https://resend.com/docs/dashboard/domains/introduction)

## Trabalhar com um agente de IA

O projeto traz instruções em `AGENTS.md`, regras em `.agents/rules/` e o design system em `DESIGN.md`. A página `/app/design-system` mostra as cores, a tipografia e os componentes padrão funcionando. As skills `planejar`, `construir`, `testar` e `publicar` já estão instaladas em `.claude/skills/` e `.agents/skills/`.

## Como gastar menos

O projeto já vem ajustado para a IA gastar menos do seu plano (`.claude/settings.json` e `.codex/config.toml`). No Codex, aceite confiar na pasta do projeto quando ele perguntar. Sem isso, a configuração não vale.

- **Uma conversa por funcionalidade.** Terminou e conferiu? Comece outra: `/clear` no Claude Code, `/new` no Codex.
- **Antes de uma pausa longa, resuma.** Digite `/compact` para a conversa voltar mais leve.
- **Confira o consumo.** `/usage` no Claude Code, `/status` no Codex.
- **Não troque de modelo no meio de uma tarefa.** Termine a tarefa primeiro.
