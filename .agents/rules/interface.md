# Interface

Leia `DESIGN.md`, na raiz do projeto, antes de criar ou alterar qualquer tela. Ele define os tokens, os padrões de página e o que evitar. Se a tela pedir algo que não está lá, acrescente ao design system e atualize o `DESIGN.md` no mesmo trabalho.

## Componentes

- Use os componentes de `src/components/ui`. Elementos do navegador como `<select>`, `<input>`, `<textarea>`, `<button>`, `<label>` e `<table>` só aparecem dentro dessa pasta. A tabela "O que usar em cada caso" está em `padroes-do-projeto.md`.
- Para um componente de base que ainda não existe, adicione com `npx shadcn@latest add <nome>`, confira se os imports usam `@/lib/utils` e acrescente um exemplo em `/app/design-system`.
- Componha os componentes existentes em vez de criar variações parecidas.
- Ícones vêm de `lucide-react`.
- Classes condicionais usam `cn()` de `src/lib/utils.ts`.

## Tema

- A cor, o estilo, o modo e a fonte têm valores iniciais em `src/config/app.ts`, e a pessoa pode mudá-los em Configurações > Aparência. Não fixe cores em hexadecimal nos componentes.
- O projeto abre no modo escuro, com o estilo `glass`. Não mude esses valores iniciais sem a pessoa pedir.
- Para mostrar o nome, a frase ou o contato do projeto, leia com `getProject()` (servidor) ou `useProject()` (navegador). Não importe `appConfig` em telas: ele guarda só os valores iniciais.
- Use os tokens do tema: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-primary-foreground`, `bg-brand-soft`, `text-brand-ink`, `text-success`, `text-warning`, `text-destructive`, `text-status-open`, `text-status-progress`, `text-status-done`.
- Agrupe conteúdo em `Card` ou em um elemento com a classe `surface`. Os dois já recebem borda, sombra e o tratamento de cada estilo.
- Para um destaque com a cor do projeto, use a classe `brand-surface` (fundo) ou `brand-text` (texto). Elas já se adaptam aos estilos `clean`, `gradient` e `glass`. Use `brand-glow` em um elemento por bloco, no máximo.
- Toda tela precisa funcionar no modo claro e no escuro.
- Títulos usam `h1`, `h2` e `h3`, que já recebem a fonte de títulos do tema.

## Tabelas

- Toda listagem usa a tabela padrão de `src/components/data-table`, com o hook `useDataTable`. O exemplo é `src/components/items/items-table.tsx`. Não liste registros em cards, em grade própria nem com `Table` usada direto.
- Cada coluna declara em `meta` o `label` e, quando filtrável, o `variant`: `text` cria a busca e `select` cria um filtro com `options`.
- Use `DataTableColumnHeader` no cabeçalho para a coluna poder ser ordenada.
- Ações da linha ficam em uma coluna `actions`, com um menu.

## Páginas da área logada

- Comece cada página com `PageHeader` (rótulo, título, descrição e ação principal).
- A Visão geral (`/app`) segue `visao-geral.md`: quatro números com comparação, gráficos e listas, sempre com dados de exemplo no modo demonstração.
- Números de resumo usam `MetricCard`, sempre com `Trend` em `detail` e um `Sparkline` ou `MetricProgress` em `visual`. Calcule o valor em `src/lib/insights.ts`, nunca dentro do componente.
- Card de gráfico usa `TrendCard`, `BreakdownCard` ou `BarsCard`, e lista curta usa `ListCard`, todos de `src/components/dashboard`. Os gráficos soltos de `src/components/charts` ficam para casos que esses cards não cobrem, com as cores de `chartColors`.
- Organize os números em `MetricGrid` e os cards em `PanelGrid`, dentro de um bloco `@container`, como em `src/components/dashboard/overview.tsx`. Assim a grade responde ao espaço do conteúdo, com o menu aberto ou recolhido.
- Lista vazia usa `EmptyState`. Tela nova com busca de dados ganha `loading.tsx`.
- Confirme exclusões com `AlertDialog`.
- Avise o resultado de cada ação com `toast`.

## Página inicial

- Todo o texto vem de `src/config/landing.ts`. Para mudar a mensagem, edite esse arquivo, não os componentes.
- As seções de planos e de depoimentos só aparecem quando as listas têm conteúdo. Preencha depoimentos somente com falas reais, autorizadas por quem disse.
- A cena do topo, as ilustrações dos benefícios e a prévia do painel usam os componentes reais com os itens de exemplo de `src/lib/landing-sample.ts`. Depois de mudar o cadastro ou a visão geral, confira essas partes na página inicial.
- A página inicial tem movimento próprio (cena viva, vitrine, efeitos ao rolar). Use o que está na seção "Movimento" do `DESIGN.md` e não acrescente caixas em volta do que já funciona.
- Escreva para o cliente do negócio: o problema que resolve, o benefício e o próximo passo. Sem promessas que o sistema não cumpre e sem números inventados.

## Acessibilidade e texto

- Mire em WCAG 2.1 AA: contraste, foco visível, uso por teclado e rótulos em todos os campos.
- Botões só com ícone têm `aria-label`.
- Layout pensado primeiro para celular. Nada pode gerar rolagem horizontal na página.
- Textos curtos, em português do Brasil, falando com a pessoa. Mensagens de erro dizem o que fazer.
- Estados de carregamento e de lista vazia sempre têm um texto.
