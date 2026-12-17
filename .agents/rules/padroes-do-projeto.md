# Padrões do projeto

Este projeto já tem um jeito de fazer cada coisa. Tela, formulário ou regra nova segue esse jeito. Não invente outro formato, mesmo que pareça melhor: um padrão diferente em cada tela é o que faz um projeto parecer amador e ficar caro de manter.

A meta é que uma pessoa programadora experiente abra qualquer arquivo e reconheça um código bem escrito: curto, previsível e igual ao arquivo ao lado.

## Antes de criar qualquer coisa

1. Procure o que já existe. Abra o exemplo mais parecido e copie a estrutura dele. O cadastro de Itens é o modelo de toda listagem.
2. Confira a página `/app/design-system` e o `DESIGN.md`. O componente que você precisa quase sempre já está lá.
3. Se realmente faltar um padrão, crie primeiro o componente de base, acrescente um exemplo em `/app/design-system`, descreva no `DESIGN.md` e só depois use na tela. Diga à pessoa que você ampliou o design system e por quê.

## O que usar em cada caso

| Preciso de | Use | Não faça |
| --- | --- | --- |
| Listar registros | `DataTable` com `useDataTable`. Modelo: `src/components/items/items-table.tsx` | Lista em cards, grade própria, `<table>` ou `Table` usada direto |
| Escolher uma opção | `Select` | `<select>` do navegador |
| Texto curto ou longo | `Input` ou `Textarea` | `<input>` e `<textarea>` |
| Senha | `PasswordInput`, de `@/components/ui/password-input` | `Input` com `type="password"` solto |
| Uma opção entre poucas, com explicação | `OptionGroup` com `OptionCard` | Botões soltos que imitam seleção |
| Escolher uma cor | `ColorPicker`, de `@/components/ui/color-picker` | `<input type="color">` ou campo de texto para o código |
| Sim ou não | `Switch` quando vale na hora, `Checkbox` dentro de formulário | Caixa de seleção do navegador |
| Botão, ou link com cara de botão | `Button`, com `asChild` e `Link` para navegar | `<button>` com classes próprias |
| Criar ou editar | `Dialog` com `FieldGroup`, `Field`, `FieldLabel` e `FieldError`. Modelo: `src/components/items/new-item-dialog.tsx` | Página separada de formulário ou campos soltos |
| Confirmar exclusão | `AlertDialog` | `confirm()` do navegador |
| Ações de uma linha | Menu na coluna `actions`. Modelo: `src/components/items/item-row-actions.tsx` | Vários botões soltos na linha |
| Situação de um registro | Selo com ponto e texto. Modelo: `src/components/items/item-status-badge.tsx` | Só cor, ou texto sem selo |
| Número de resumo | `MetricCard` com `Trend` e `Sparkline` ou `MetricProgress` | Card montado à mão, ou só com o número |
| Ícone dentro de um quadrado | `IconTile` | Quadrado montado à mão com `grid place-items-center` |
| Gráfico em card | `TrendCard`, `BreakdownCard` ou `BarsCard`, de `@/components/dashboard/chart-cards` | `Card` com gráfico montado à mão, ou biblioteca usada direto na tela |
| Lista curta em card | `ListCard`, de `@/components/dashboard/list-card` | Lista montada à mão dentro de um `Card` |
| Primeira tela da área logada | A estrutura de `visao-geral.md`, com os dados do assunto | Números soltos e cards de texto, sem gráfico |
| Topo da primeira tela | `DashboardHero`, a faixa de destaque | `PageHeader` simples na Visão geral |
| Nome, frase ou contato do projeto | `getProject()` no servidor, `useProject()` no navegador | Importar `appConfig` na tela |
| Configuração nova | `SettingsCard` em uma aba de `/app/configuracoes`. Modelo: `src/components/settings/project-details-form.tsx` | Página de configuração separada |
| Topo da página | `PageHeader` | `h1` solto com espaçamento próprio |
| Agrupar conteúdo | `Card` ou a classe `surface` | `div` com borda e sombra próprias |
| Enviar e-mail | `sendEmail` com um modelo de `src/emails`. Modelo: `src/emails/message-email.tsx` | HTML montado em texto |
| Atalho em forma de card | `ShortcutLink` ou `ShortcutButton` | Card clicável montado à mão |
| Lista vazia, carregando e resultado | `EmptyState`, `loading.tsx` com `Skeleton` e `toast` | Texto solto ou tela em branco |
| Ícone | `lucide-react` | SVG colado no componente |

## Receita de um cadastro novo

Exemplo com clientes. Crie os arquivos nesta ordem, copiando o equivalente de Itens e trocando os nomes:

| Passo | Arquivo | Copie de |
| --- | --- | --- |
| 1 | `src/server/db/schema.ts`, tabela `customers` | A tabela `items` do mesmo arquivo |
| 2 | `src/lib/customers.ts` | `src/lib/items.ts` |
| 3 | `src/server/queries/customers.ts` | `src/server/queries/items.ts` |
| 4 | `src/server/actions/customers.ts` | `src/server/actions/items.ts` |
| 5 | `src/components/customers/customers-table.tsx` | `src/components/items/items-table.tsx` |
| 6 | `src/components/customers/new-customer-dialog.tsx` | `src/components/items/new-item-dialog.tsx` |
| 7 | `src/components/customers/customer-row-actions.tsx` | `src/components/items/item-row-actions.tsx` |
| 8 | `src/app/(platform)/app/clientes/page.tsx` e `loading.tsx` | `src/app/(platform)/app/itens/` |
| 9 | `src/config/navigation.ts`, item novo no menu | O item "Itens" |
| 10 | `src/lib/access.ts`, grupo novo em `permissionGroups` | O grupo "Itens" |

No passo 1 a tabela usa `dataTable`, como `items`, para existir separada no teste e na produção. Logo depois de editar o `schema.ts`, rode `npm run db:push` você mesmo, sem pedir à pessoa. Ele aplica no ambiente de teste; a produção recebe a tabela ao publicar.

As permissões do passo 10 (`customers.write` e `customers.delete`) entram nas ações do passo 4, em `{ permission }`, e nos botões dos passos 6 e 7, com `useCan`. Ao terminar, avise a pessoa para marcar as permissões novas nos papéis, em Configurações > Papéis: só o Administrador já nasce com elas.

A tela pronta tem `PageHeader`, a tabela padrão com busca, filtros, ordenação e paginação, o botão de novo registro na barra da tabela, o menu de ações em cada linha, o estado vazio e o `loading.tsx`. Quando o pedido da pessoa for além disso, mantenha essa base e acrescente o que falta.

## Qualidade do código

- **Arquivo curto.** Passou de 200 linhas, divida por responsabilidade. O teto é 300, e o check barra.
- **Uma responsabilidade por arquivo.** `page.tsx` busca os dados e monta componentes. A interface fica em `src/components/<assunto>/`.
- **Lógica fora do JSX.** Cálculo, formatação e validação ficam em `src/lib`, em funções puras.
- **Sem código morto.** Nada de arquivo sem uso, import sobrando, `console.log`, trecho comentado ou `TODO` esquecido.
- **Sem atalho para passar no check.** Nada de `any`, `@ts-ignore` ou checagem desligada. O projeto ignora comentários `eslint-disable`.
- **Sem cópia.** Se dois arquivos ficaram quase iguais, extraia o que é comum. Se um componente de base quase serve, acrescente uma prop em vez de criar um parecido.
- **Nomes que dizem o que a coisa é.** Sem abreviação e sem nomes vagos como `data`, `info` ou `handleClick2`.
- **Estado no lugar certo.** O que vem do banco é buscado no servidor. Estado local só para o que a tela controla.
- **Biblioteca nova só com motivo.** Diga à pessoa qual é e por que o projeto ainda não resolve.

## O que o check barra

`npm run check` falha quando encontra:

- `<select>`, `<table>`, `<input>`, `<textarea>`, `<button>`, `<label>` ou `<dialog>` fora de `src/components/ui`;
- `Table`, de `@/components/ui/table`, importada fora de `src/components/data-table`;
- cor em hexadecimal dentro de `className`;
- arquivo com mais de 300 linhas;
- ternário dentro de ternário, mais de três blocos aninhados, variável sem uso ou `<img>` no lugar de `next/image`.

Corrija o código. Não altere `eslint.config.mjs` e não mova um arquivo para `src/components/ui` para escapar de uma regra. Essa pasta guarda só componentes de base, reutilizados em várias telas.

## Revise como quem vai aprovar

Antes de dizer que terminou, releia o que escreveu como uma pessoa experiente revisando o trabalho de outra:

1. A tela nova parece feita por quem fez a de Itens? Mesmos componentes, espaçamentos e tom de texto?
2. Algum arquivo faz mais de uma coisa ou passou de 200 linhas?
3. Você criou algo que o projeto já tinha?
4. Sobrou código sem uso?
5. O claro, o escuro e o celular estão certos?

Se a resposta a alguma for "não sei", confira antes de entregar.
