# Design system

Este documento descreve a aparência do projeto e como mantê-la ao criar telas novas. Vale para pessoas e para agentes. Tudo aqui corresponde ao que está em `src/app/globals.css`, `src/lib/theme.ts` e nos componentes.

Leia antes de qualquer trabalho de interface. Se uma tela nova precisar de algo que não está aqui, acrescente ao sistema (token ou componente) e atualize este arquivo no mesmo trabalho.

## Identidade deste projeto

O Pontos do Lar nasceu de um caderno de família. A marca usa a inicial P até a família escolher uma logomarca. O lilás destaca as ações e os exemplos do dia a dia trazem a infância para a tela.

| Campo | Valor |
| --- | --- |
| Nome | Pontos do Lar |
| Para quem é | Mães e outros responsáveis que querem combinar tarefas com os filhos e conversar sobre os valores da casa. |
| Tom de voz | Acolhedor, simples e concreto. Valorize o esforço da criança e evite rótulos ou comparações entre irmãos. |
| Cor | `#7c29a8` |
| Estilo | Vidro (`glass`) |
| Modo inicial | Escuro (`dark`) |
| Fonte | Moderna (`modern`) |

A página `/app/design-system` mostra tudo isto funcionando: cores, tipografia, botões, selos, campos, superfícies, gráficos e estados. Ao criar um componente padrão novo, acrescente um exemplo lá no mesmo trabalho.

## Princípios

1. **Uma cor, muitas superfícies.** A identidade vem de uma única cor (`theme.color`). O resto é neutro, levemente tingido por ela. Cor forte só aparece em ação principal, item ativo e dado em destaque.
2. **Profundidade por camadas.** Fundo, luz ambiente, superfície e conteúdo. A hierarquia vem de borda fina e sombra curta, não de caixas pesadas, brilho ou degradê forte.
3. **Números legíveis.** Todo número que muda usa algarismos tabulares e vem de um cálculo, nunca de um valor fixo no componente.
4. **Calmo por padrão.** Brilho e degradê são reservados a poucos pontos por tela. Movimento é curto e some para quem pede menos movimento.
5. **Claro e escuro no mesmo nível.** Cada modo tem valores próprios. O claro não é o escuro invertido.

## Tema

O tema tem valores iniciais em `src/config/app.ts`. Quem administra o projeto muda cor, estilo, fonte e modo em Configurações > Aparência, e o que for salvo lá vale mais do que o arquivo:

| Campo | Valores | Efeito |
| --- | --- | --- |
| `color` | hexadecimal de 6 dígitos | Cor da marca. Valor inválido cai em `#5b47b3`. |
| `style` | `clean`, `gradient`, `glass` | Tratamento das superfícies e dos destaques. |
| `mode` | `light`, `dark` | Modo inicial. Cada pessoa pode alternar. |
| `font` | `modern`, `friendly`, `elegant` | Família tipográfica. |
| `contrast` | hexadecimal de 6 dígitos, opcional | Cor de contraste. Sem ela, o tema usa laranja (`#d95926`), ou azul-petróleo (`#0e7490`) quando a cor da marca já é quente. |

`src/app/layout.tsx` lê o tema com `getProject()`, aplica `data-style` e `data-font` no `<html>` e injeta as variáveis de cor calculadas por `buildThemeVariables(theme)`. Como a cor pode mudar pela tela, nenhum componente pode depender de uma cor fixa.

### Logomarca

A pessoa envia, troca e remove a logomarca em Configurações > Projeto (`src/components/settings/logo-form.tsx`). O navegador corta a margem transparente, reduz a imagem para até 512 px e converte para PNG antes de enviar; a imagem fica guardada no banco e é entregue em `/marca/<versão>.png`. O que foi enviado pela tela vale mais do que o campo `logo` de `src/config/app.ts`, que aponta para um arquivo em `public/` e serve de valor inicial. `BrandMark` (`src/components/brand-mark.tsx`) é o único lugar que desenha a marca: com logomarca mostra a imagem, e sem ela mostra a inicial do nome na cor do tema.

- Use PNG com fundo transparente. Fundo branco ou colorido aparece como um retângulo no modo escuro.
- Quando a imagem já traz o nome do projeto, desligue "Mostrar o nome do projeto ao lado da imagem" na tela (ou `showName: false` no arquivo), para o nome não aparecer duas vezes.
- Confira a marca no claro e no escuro, no topo da página inicial e na lateral aberta e recolhida. Se ela sumir em um dos modos, avise a pessoa e proponha uma versão clara ou escura da logomarca.

### Como a cor é derivada

`src/lib/theme.ts` calcula, a partir de `color`:

- `--brand`: a cor como foi escolhida. Tinge fundos e bordas.
- `--primary`: cor de preenchimento. No claro é a própria cor. No escuro ela é clareada até ter contraste 3:1 com o fundo.
- `--primary-foreground`: branco ou quase preto, o que tiver mais contraste sobre `--primary`.
- `--brand-ink`: versão da cor para texto e ícones, ajustada para 4,5:1 no claro e 6:1 no escuro.
- `--contrast`: a cor de contraste como foi definida. `--contrast-foreground` é branco, ou quase preto quando a cor escolhida é clara demais para texto branco.

`globals.css` deriva o restante:

- `--brand-accent`: a cor com o matiz girado 40 graus. Segunda ponta dos degradês.
- `--brand-soft`: a cor a 11% (claro) ou 16% (escuro). Fundo de selos e de ícones.
- `--brand-gradient`: sólido no `clean`. No `gradient` e no `glass` vai de `--grad-cool` (o tom vizinho mais frio) a `--grad-warm` (o mais quente), passando por `--primary`. É o degradê do botão principal, do bloco de ícone sólido e das barras de progresso.
- Luz ambiente (`--ambient-1` a `--ambient-3`): três manchas grandes atrás de todo o conteúdo, nas cores `--primary`, `--grad-warm` e `--grad-cool`.
- `--chart-1`, `--chart-2`, `--chart-3`: cor, matiz +40 e matiz -40.

Nunca escreva uma cor em hexadecimal dentro de um componente. Use os tokens.

## Tokens

### Cores

| Token (classe Tailwind) | Uso |
| --- | --- |
| `bg-background`, `text-foreground` | Fundo da página e texto principal. |
| `bg-card` | Superfícies: cards e painéis. |
| `bg-popover` | Menus, seletores e diálogos. |
| `bg-muted`, `text-muted-foreground` | Áreas de apoio e texto secundário. |
| `border-border`, `border-input` | Bordas de superfície e de campo. |
| `bg-primary`, `text-primary-foreground` | Ação principal. |
| `text-brand-ink`, `bg-brand-soft` | Ícones, rótulos e selos com a cor da marca. |
| `bg-contrast`, `text-contrast-foreground` | Cor de contraste. Reservada ao aviso de ambiente no cabeçalho: "MODO DEMONSTRAÇÃO" sem login e sem banco, "AMBIENTE DE TESTE" no computador ou em uma prévia da Vercel. No site publicado o aviso some. |
| `text-success`, `text-warning`, `text-destructive` | Resultado bom, atenção e erro. |
| `text-status-open`, `text-status-progress`, `text-status-done` | Situação de um registro, em selos e gráficos. |
| `text-chart-1`, `text-chart-2`, `text-chart-3` | Séries de gráfico. |

### Superfícies, sombra e brilho

| Token | Valor resumido |
| --- | --- |
| `--surface-shadow` (`shadow-surface`) | Sombra curta e leve. A separação vem da borda fina, não da sombra. |
| `--surface-highlight` | Luz fina no topo de cada superfície. |
| `--surface-blur` | Desfoque de fundo. Só existe no estilo `glass`. |
| `--glow` (`shadow-glow`) | Contorno fino com a cor da marca. Só na marca e em um destaque por bloco. |
| `--active-soft` (`bg-active-soft`) | Fundo suave do item selecionado: menu lateral e abas. O texto usa `text-brand-ink`. |
| `--ambient-1`, `-2`, `-3` | Luz de fundo bem discreta atrás do conteúdo. Varia por estilo e modo. |

Todo `Card` e qualquer elemento com a classe `surface` recebem borda, sombra, luz de topo e desfoque automaticamente. Para um painel que não seja `Card`, use a classe `surface`.

O `Card` tem um só espaçamento: 20px por dentro (`px-5`, `py-5`) e 20px entre o cabeçalho, o conteúdo e o rodapé. Não passe `gap-*`, `p-*` nem `py-*` a um `Card` comum para mudar isso. As exceções já existem e são três: o cartão de número, o painel da tabela e o cartão das telas de login.

O menu lateral não é um card: fica encostado na borda esquerda, de cima a baixo, separado do conteúdo por uma linha. Não coloque o menu dentro de uma caixa com cantos arredondados ou sombra.

Item selecionado (menu lateral, abas) usa fundo `bg-active-soft` com texto `text-brand-ink`. No menu lateral aberto, o item ativo ganha ainda um traço fino na cor do projeto, à esquerda. Fundo cheio na cor da marca fica só para o botão principal.

### Bloco de ícone

`IconTile` (`src/components/ui/icon-tile.tsx`) é o único formato de ícone dentro de um quadrado: cartões de número, linhas de lista, atalhos, estados vazios e a primeira coluna da tabela. Não monte esse quadrado à mão com `grid place-items-center`.

| Propriedade | Valores |
| --- | --- |
| `size` | `sm` (32px, linha de tabela), `md` (36px, o padrão) e `lg` (44px, atalho e estado vazio). |
| `tone` | `brand` (padrão), `accent`, `success`, `warning`, `danger`, `neutral` e `solid` (fundo cheio, um por bloco). |

Use o tom para dizer algo: verde para o que foi concluído, amarelo para o que espera, vermelho para o que venceu. Em uma fileira de números, um tom por cartão.

### Raios

`--radius` é 12px. Dele saem `rounded-sm` (6px), `rounded-md` (8px), `rounded-lg` (12px), `rounded-xl` (16px) e `rounded-2xl` (22px).

- Campos e botões: `rounded-md`. Botões de chamada na página inicial: `rounded-full`.
- Item de menu e bloco de ícone: `rounded-lg`.
- Cards e painéis: `rounded-xl`.
- Blocos grandes da página inicial: `rounded-3xl`. O bloco de fecho, na cor do projeto: `rounded-4xl`.
- Selos e pílulas: `rounded-full`.

### Tipografia

| Fonte (`font`) | Texto | Títulos |
| --- | --- | --- |
| `modern` | Geist | Geist |
| `friendly` | Nunito | Nunito |
| `elegant` | Geist | Playfair Display |

- `h1`, `h2` e `h3` recebem a fonte de títulos e o espaçamento negativo entre letras.
- Escala usada: `text-xs` (rótulos e legendas), `text-sm` (apoio), base (corpo), `text-lg` (subtítulo), `text-3xl` a `text-4xl` (título de página).
- Na página inicial os títulos são grandes: `text-4xl` a `text-6xl` nas seções (já vem no `SectionHeading`) e tamanho fluido com `clamp()` no topo, no fecho e nos números dos passos.
- Números que mudam usam `tabular-nums`.
- Títulos usam `text-balance`. Parágrafos usam `text-pretty`.

### Espaçamento

- Entre cards de uma grade: `gap-4`. Entre blocos de uma página: `gap-6`.
- Dentro de um card: 20px, que já vem no `Card`.
- Seções da página inicial: `py-20` no celular, `py-28` em telas grandes, largura máxima `max-w-6xl`.
- Área logada: a mesma margem dos dois lados e embaixo (24px no computador, 16px no celular). Ela vem da classe `page-gutter` e do `py-6` do layout. Não some margem extra nas telas.
- O cabeçalho da área logada e o topo do menu lateral têm a mesma altura (`h-14`), para as linhas se encontrarem.

## Os três estilos

| | `clean` | `gradient` | `glass` |
| --- | --- | --- | --- |
| Superfície | Sólida | Sólida, com um véu da cor no canto | Translúcida, com desfoque de fundo |
| Luz ambiente | Quase nenhuma | Duas manchas discretas | Três manchas discretas |
| Destaque (`brand-surface`) | Cor sólida | Degradê curto, entre tons vizinhos | Cor quase sólida, um pouco mais clara no topo |
| Texto em destaque (`brand-text`) | Cor sólida | Degradê | Degradê |

Uma tela nova não precisa de código por estilo. Usando `Card`, `surface`, `brand-surface` e `brand-text`, ela se adapta sozinha.

## Classes utilitárias do projeto

| Classe | Para quê |
| --- | --- |
| `surface` | Painel com a aparência de card. |
| `surface-interactive` | Painel clicável: sobe 2px e realça a borda ao passar o cursor. |
| `brand-surface` | Fundo com a cor da marca. |
| `brand-glow` | Halo da cor. Use junto de `brand-surface` no elemento mais importante do bloco. |
| `brand-text` | Texto com a cor da marca. |
| `eyebrow` | Rótulo pequeno, em maiúsculas, acima de um título da página inicial. |
| `page-eyebrow` | Rótulo discreto acima do título das telas da área logada. Já vem no `PageHeader`. |
| `page-gutter` | Margem lateral da área logada. Já vem no layout. |
| `grid-backdrop` | Grade fina decorativa que some nas bordas. |
| `text-outline` | Texto só com o contorno das letras. Para palavras grandes e decorativas. |
| `nav-link` | Link de texto com um traço que cresce ao passar o cursor. |
| `grain` | Textura fina por cima de um fundo grande, como o bloco de fecho. |
| `animate-rise` | Entrada suave de um bloco. |

## Movimento

A página inicial se move; a área logada fica calma. As animações usam só `transform`, `opacity` e `clip-path`, e ficam paradas no estado final para quem pede menos movimento. Não instale biblioteca de animação: o que está aqui resolve.

| Recurso | Como usar |
| --- | --- |
| Revelar ao rolar | `data-reveal` no bloco. Para entrar em sequência, `style={revealDelay(index)}` de `src/lib/motion.ts`. |
| Título que acende ao rolar | Já vem no `SectionHeading`. Fora dele, classe `lit-words` no título, com cada palavra em um `<span>` e a posição em `--w`. |
| Luz que segue o cursor | `data-spotlight` em um painel. `data-pointer` passa só a posição (`--mx`, `--my`), sem desenhar a luz. |
| Botão que acompanha o cursor | `<span data-magnetic>` em volta do botão. Use só na chamada principal de um bloco. |
| Inclinar com o cursor | `data-tilt` no bloco. Os filhos leem `--tilt-x` e `--tilt-y`, de -1 a 1. A classe `stage-tilt` já inclina o que estiver dentro. |
| Fundo de pontos vivo | Componente `DotField`, de `src/components/motion`. A cor é a do texto: passe `text-primary` ou deixe herdar. |
| Entrada do topo | `hero-line` em volta de cada palavra do título e `hero-fade` nos outros blocos, com a ordem em `--order`. |
| Texto com brilho | `brand-text brand-shimmer`. |
| Luz ambiente em movimento | Bloco `aurora` com três `<span>`. |
| Arco de luz | `<div aria-hidden className="horizon" />` dentro de um bloco com `relative`. Fecha o topo da página. |
| Foco de luz | `<div aria-hidden className="spot-beam" />` no início de uma seção com `relative`. Desce do alto até o conteúdo. |
| Anéis com pontos em órbita | `stage-rings` com dois `<span className="stage-orbit motion-loop" />`. No bloco de fecho, `cta-rings`. |
| Reflexo e seta no botão | `sheen` (reflexo que atravessa) e `arrow-nudge` (a seta avança ao passar o cursor). |
| Borda luminosa | `spin-border` em um painel com `relative`. |
| Flutuar | `float-a` ou `float-b`. |
| Linha que se desenha | `draw-in`. O mini gráfico já usa. |
| Roteiro em ciclo | Nas ilustrações: `type-text` (texto digitado), `phase-1` a `phase-4` (peças que entram em ordem), `phase-dim`, `phase-press`, `bar-grow` e `cycle-turn`, com a posição em `style={cycleIndex(index)}`. |
| Faixa de palavras | Componente `Marquee`. |

`MotionObserver`, em `src/components/motion`, liga a revelação e tudo o que depende do cursor. Ele já está na página inicial. Toda animação em ciclo leva também a classe `motion-loop`, que pausa fora da tela. Os efeitos ligados à rolagem (título que acende, números dos passos, painel que endireita, topo que se afasta) usam `animation-timeline`: no navegador que não tem esse recurso, o conteúdo aparece pronto, sem o efeito. Os gráficos animam ao entrar e respeitam o pedido de menos movimento.

## Padrões de página

### Cabeçalho de página

`PageHeader` (`src/components/platform/page-header.tsx`): rótulo opcional (`eyebrow`), título em `text-2xl` (`text-3xl` em telas grandes), descrição de uma linha e ações à direita. Toda tela da área logada começa com ele. A visão geral usa a mesma estrutura com a saudação no lugar do título.

### Abas e seletor de período

`Tabs` de `src/components/ui/tabs.tsx`. A lista é uma caixa com borda da altura de um botão. A aba selecionada usa `bg-active-soft` com `text-brand-ink`. Use para alternar a visão dos mesmos dados, como 7, 30 e 90 dias.

### Grade bento

A visão geral usa `grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-12`, dentro de um bloco `@container`. Cada card declara a largura com `@5xl:col-span-*`. Combinações usadas: 8 + 4 e 4 + 4 + 4. A grade responde ao espaço que sobra para o conteúdo, não à largura da janela: com o menu aberto em uma janela média os cards ficam em duas colunas, e no celular em uma. Dê mais largura ao que a pessoa precisa ler primeiro.

### Faixa de destaque

`DashboardHero` (`src/components/dashboard/dashboard-hero.tsx`) abre a visão geral: um card maior (classe `hero-panel`) com um degradê leve da marca nos cantos, no mesmo tom suave dos outros cards. Leva a data, a saudação, uma frase com o que pede atenção, até três destaques em blocos discretos (`hero-chip`) e as ações. Não pinte a faixa inteira com a cor da marca. Use uma faixa por tela, só na visão geral.

### Card de número

`MetricCard` (`src/components/dashboard/metric-card.tsx`): bloco de ícone e rótulo na primeira linha, valor grande, linha de detalhe e um elemento visual no rodapé, sempre com a mesma altura.

- O ícone recebe um tom (`tone`) diferente em cada cartão da fileira, e o card ganha uma luz suave nesse tom no canto.
- O primeiro card da fileira leva `featured`, que deixa a luz do canto um pouco mais presente. Só um por fileira. Nenhum card de número é pintado inteiro com a cor da marca.
- A variação contra o período anterior usa `Trend`. Verde quando melhorou, vermelho quando piorou. Para medidas em que diminuir é bom, passe `lowerIsBetter`.
- O rodapé leva um `Sparkline` com `className="h-14"`, que vai de uma borda à outra, ou um `MetricProgress`, barra com legenda e porcentagem para quando não há série no tempo. É apoio visual: o número já diz o essencial.
- O `Sparkline` junta dias vizinhos quando a série tem mais de 12 pontos, para mostrar a tendência.
- Os valores vêm de `src/lib/insights.ts`. Um número novo começa por uma função nova ali.
- A linha de detalhe e o rodapé são obrigatórios: um card só com o número não existe neste projeto.
- A fileira dos quatro números fica dentro de `MetricGrid` e os cards abaixo dentro de `PanelGrid` (`src/components/dashboard/dashboard-grid.tsx`).

### Card de gráfico

Use os cards prontos de `src/components/dashboard/chart-cards.tsx`. Eles recebem os números calculados e já trazem título, descrição, legenda e a largura na grade:

| Componente | Uso |
| --- | --- |
| `TrendCard` | Evolução no tempo, até duas séries, com o total de cada uma na legenda. Ocupa 8 colunas. |
| `BreakdownCard` | Partes de um total: rosca com o total no centro e a lista com número, porcentagem e barra fina. |
| `BarsCard` | Comparação entre poucas categorias. |

A primeira tela da área logada sempre tem um `TrendCard` e um `BreakdownCard` ou `BarsCard`. A receita está em `.agents/rules/visao-geral.md`.

Para um caso que esses cards não cobrem, monte um `Card` com título, descrição curta dizendo o que é medido e, quando há mais de uma série, `ChartLegend` na ação do cabeçalho. Os gráficos soltos ficam em `src/components/charts`:

| Componente | Uso |
| --- | --- |
| `AreaChart` | Evolução no tempo, uma ou mais séries. |
| `BarChart` | Comparação entre poucas categorias. A maior barra fica em destaque. |
| `DonutChart` | Partes de um total, com o total no centro. |
| `Sparkline` | Tendência em miniatura, sem eixos. |

As cores vêm de `chartColors` (`src/components/charts/chart-theme.ts`). Não passe cores fixas.

### Tabela

Toda listagem usa `DataTable` com `useDataTable`. Ele desenha um painel só: busca e filtros em cima, a tabela no meio e a paginação embaixo, separados por linha fina. Não coloque a busca nem a paginação fora dele. Cabeçalho discreto, linhas com realce ao passar o cursor, bloco de ícone pequeno antes do nome (`ItemCategoryTile` no exemplo), selo de situação com ponto colorido (`ItemStatusBadge`) e ações em um menu no fim da linha. O exemplo completo é `src/components/items/items-table.tsx`. A paginação começa em 25 linhas, oferece 25, 50, 75 e 100 e, quando não cabe em uma linha, centraliza o resumo e os botões de página.

### Lista dentro de um card

`ListCard` (`src/components/dashboard/list-card.tsx`): linhas separadas por uma linha fina, cada uma com um `IconTile`, o título em `text-sm font-medium`, uma segunda linha em `text-xs text-muted-foreground` e, à direita, um selo ou um valor curto. Recebe as linhas prontas, o estado vazio e, se houver, o atalho para a lista completa. Os modelos são "Próximos prazos" e "Atividade recente", em `src/components/dashboard/overview-lists.tsx`.

### Cabeçalho da área logada

`PlatformHeader` traz o botão do menu, a busca (`HeaderSearch`, com borda e fundo de cartão, que recebe o cursor com a tecla `/`) e, à direita, avisos e o modo claro ou escuro. Tem a mesma altura do topo do menu lateral.

### Formulário

Campos dentro de `FieldGroup` e `Field`, com `FieldLabel` em todo campo e `FieldError` logo abaixo do campo com problema. A mesma validação zod roda no navegador e no servidor. O botão de envio mostra o estado de espera no próprio texto. Campo de senha é sempre `PasswordInput`, que traz o botão de mostrar e esconder. Para escolher uma entre poucas opções com explicação, use `OptionGroup` com `OptionCard` (`src/components/ui/option-group.tsx`); para muitas opções, `Select`. Para escolher uma cor, use `ColorPicker` (`src/components/ui/color-picker.tsx`): o botão mostra a cor atual e abre a área de seleção, com o código hexadecimal embaixo. Ele é feito com a `react-colorful` dentro do `Popover`; não use a biblioteca direto na tela.

### Configurações

`/app/configuracoes` tem um submenu (`SettingsNav`) e, em cada aba, cartões `SettingsCard`: título, uma frase, os campos e um rodapé com o botão de salvar à direita. A área das configurações ocupa toda a largura da tela, sem limite: quando o cartão tem 48rem ou mais, o título e a frase ficam à esquerda e os campos à direita; abaixo disso, um embaixo do outro. Não coloque largura máxima em volta dos cartões. Um cartão cujo conteúdo precisa da largura inteira, como o editor dos e-mails com a prévia ao lado, usa `stacked` para manter o título em cima. Uma configuração nova entra como mais um `SettingsCard` na aba que faz sentido, com um formulário que usa `useActionForm` e avisa o resultado com `toast`. Modelo: `src/components/settings/project-details-form.tsx`.

### Telas de login

Ficam em `src/app/(auth)` e usam a moldura `AuthShell` com um `AuthCard` de até 24rem no centro: título, uma linha de explicação, o formulário e um link de apoio no rodapé. O erro geral aparece em um `Alert` acima dos campos, e o aviso de e-mail enviado substitui o formulário. Tela nova de login copia `src/components/auth/sign-in-form.tsx` e usa o hook `useActionForm`.

### Diálogo

`Dialog` para criar ou editar, `AlertDialog` para confirmar algo que não tem volta. Título em forma de ação ou de pergunta, descrição de uma frase, ação principal à direita.

### Atalho

`ShortcutLink` e `ShortcutButton` (`src/components/ui/shortcut-card.tsx`): card clicável com ícone, título e uma frase. Use `isHighlighted` em um atalho por grupo, no máximo.

### Estado vazio, carregando e erro

- Vazio: `EmptyState` (`src/components/empty-state.tsx`) com ícone, título, uma frase e, se fizer sentido, a ação que resolve.
- Carregando: `loading.tsx` com `Skeleton` no formato do conteúdo que vai chegar. Mantenha os cartões (`Card`) e ponha o `Skeleton` só no lugar do texto, do número e do gráfico: `OverviewSkeleton` e `DataTableLoading` são os modelos, e `PageHeaderSkeleton` reserva o topo da página. O `Skeleton` já vem no tom da cor do projeto (`--skeleton`), com uma luz que atravessa; não troque a cor dele com `bg-*`.
- Erro: `error.tsx` com uma mensagem simples e o botão "Tentar de novo".

### Página inicial

Seções em `src/components/marketing`, todas alimentadas por `src/config/landing.ts`, nesta ordem:

| Seção | Arquivo | O que é |
| --- | --- | --- |
| Cabeçalho | `site-header.tsx` | Links soltos, sem caixa. Ganha fundo quando a página rola. |
| Topo | `hero.tsx` | Título grande à esquerda e a cena viva à direita, sobre o fundo de pontos. Fecha com a linha de destaques (`highlights.tsx`) sobre um arco de luz. Ao rolar, a cena se afasta. |
| Cena viva | `hero-scene.tsx` | Uma janela do sistema em que itens entram, andam e são concluídos sozinhos, com dois cartões flutuando na frente (`scene-chip.tsx`). O roteiro fica em `hero-scene-state.ts`. |
| Faixa de palavras | `marquee.tsx` | Os títulos dos benefícios em letras grandes, em duas faixas. |
| Benefícios | `benefits.tsx` | Vitrine: a lista à esquerda passa sozinha e só o item escolhido mostra a descrição. A ilustração dele aparece à direita, solta sobre anéis de luz, e inclina com o cursor (`benefits-showcase.tsx`). |
| Por dentro | `product-preview.tsx` | O painel de verdade sob um foco de luz, que endireita conforme a página rola. |
| Passos | `steps.tsx` | Números grandes que se preenchem ao rolar, com um marcador de cada passo sobre a linha. |
| Planos e depoimentos | `pricing.tsx`, `testimonials.tsx` | Só aparecem quando há conteúdo. |
| Perguntas | `faq.tsx` | Lista com linhas finas, sem caixas. |
| Fecho | `final-call.tsx` | Bloco inteiro na cor do projeto, com o convite em letras grandes e anéis ao fundo. |
| Rodapé | `site-footer.tsx` | Links e o nome do projeto em letras gigantes. |

Cada seção começa com `SectionHeading`: título à esquerda e subtítulo à direita (`split`, o padrão), tudo centralizado (`center`) ou empilhado em uma coluna estreita (`start`).

A página inicial evita caixas: prefira linha fina, tipografia grande e espaço. `surface` fica para o que é mesmo um painel, como a prévia do painel e os cartões de plano. A ilustração da vitrine não tem moldura: ela flutua sobre os anéis.

A cena do topo, as ilustrações dos benefícios (`src/components/marketing/visuals`) e a prévia do painel (`dashboard-preview.tsx`) usam os itens de exemplo, calculados em `src/lib/landing-sample.ts`, e os componentes reais da área logada, como o selo de situação. Ao mudar o cadastro ou o painel, confira essas três partes. Uma ilustração nova entra como mais um arquivo em `visuals` e uma opção em `BenefitVisual`.

## Texto da interface

- Português do Brasil, direto, falando com a pessoa: "Novo item", "Tentar de novo".
- Botão diz a ação. Evite "OK" e "Enviar" sozinhos.
- Mensagem de erro diz o que aconteceu e o que fazer, sem termo técnico.
- Sem emoji e sem ponto de exclamação.
- Datas no formato brasileiro e fuso `America/Sao_Paulo`, pelas funções de `src/lib/format.ts`.

## Acessibilidade

- Contraste mínimo AA. As cores derivadas em `theme.ts` já garantem isso para texto e botões com qualquer `color`.
- Foco sempre visível: os componentes de `src/components/ui` já trazem o anel de foco. Elemento clicável feito à mão precisa de `focus-visible:ring-[3px] focus-visible:ring-ring/50`.
- Botão só com ícone tem `aria-label`. Ícone decorativo tem `aria-hidden`.
- Cor nunca é o único sinal: situação tem texto, variação tem seta e sinal.
- `prefers-reduced-motion` desliga animações e transições em `globals.css`.
- Nenhuma tela gera rolagem horizontal em 375px de largura.

## Faça e evite

Faça:

- Use `Card` ou `surface` para qualquer agrupamento.
- Monte toda listagem com `DataTable` e todo campo com os componentes de `src/components/ui`.
- Reserve `brand-surface` com `brand-glow` para um elemento por bloco.
- Mantenha o visual sóbrio: superfícies lisas, borda fina, sombra curta e cor forte só na ação principal.
- Confira cada tela nova no claro, no escuro e no celular.
- Ao mexer no menu lateral, confira aberto e recolhido: a marca, os ícones, a linha e a conta ficam no mesmo eixo.
- Escreva a descrição do card dizendo o que o número ou o gráfico mede.

Evite:

- Cor fixa em componente, inclusive em `style`.
- Elementos do navegador como `<select>`, `<input>`, `<button>` e `<table>` fora de `src/components/ui`.
- Um formato novo de lista, formulário ou card quando já existe um padrão para o caso.
- Ícone dentro de um quadrado feito à mão. Use `IconTile`.
- Mais de duas séries no mesmo gráfico.
- Degradê em texto corrido, em bordas ou em mais de um título por tela.
- Sombra, borda e fundo fortes ao mesmo tempo no mesmo elemento.
- Número, depoimento ou cliente inventado na página inicial.
- Novo componente parecido com um que já existe. Estenda o existente.
