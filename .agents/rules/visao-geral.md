# Visão geral

A Visão geral (`/app`) é a primeira tela que a pessoa vê depois de entrar. Ela nunca é uma fileira de números soltos com dois cards de texto: tem números com comparação, gráficos e listas, com dados já na primeira abertura. O `npm run check` barra a Visão geral sem a faixa de destaque, sem números ou sem gráficos.

## O que toda Visão geral tem

De cima para baixo, dentro de um bloco `@container`, como em `src/components/dashboard/overview.tsx`:

1. `DashboardHero`, a faixa de destaque do topo, com um degradê leve: a data, a saudação com o nome de quem entrou, uma frase com o que pede atenção, até três destaques (`highlights`) que não se repetem nos cards abaixo, o botão da ação principal e o período (7, 30 e 90 dias).
2. `MetricGrid` com quatro `MetricCard`. O primeiro leva `featured`, que dá um pouco mais de cor ao canto; só ele. Cada um tem ícone com um tom diferente, `detail` com um `Trend` comparando com o período anterior e `visual` com um `Sparkline` (série no tempo) ou um `MetricProgress` (parte de um total). `detail` e `visual` são obrigatórios.
3. `PanelGrid` com cinco cards: um `TrendCard`, um `BreakdownCard` e mais três entre `BarsCard` e `ListCard`.
4. Atalhos para as ações mais comuns (`OverviewShortcuts`).

| Bloco | Pergunta que responde | Exemplos |
| --- | --- | --- |
| `DashboardHero` | O que importa agora, em uma olhada? | Saudação, pendências e três destaques |
| `MetricCard` | Quanto, e melhorou ou piorou? | Pedidos no mês, edições publicadas, tempo médio de resposta |
| `TrendCard` | Como evoluiu dia a dia? | Criados e concluídos, vendas e devoluções |
| `BreakdownCard` | Como o total se divide? | Por situação, por categoria, por canal |
| `BarsCard` | Qual categoria se destaca? | Por dia da semana, por responsável |
| `ListCard` | O que olhar agora? | Próximos prazos, últimos cadastros, o que precisa de revisão |

Os blocos estão em `src/components/dashboard` (`dashboard-hero.tsx`, `metric-card.tsx`, `chart-cards.tsx`, `list-card.tsx`, `dashboard-grid.tsx`). Eles recebem os números prontos: você não monta `Card` nem gráfico à mão.

```tsx
<DashboardHero
  eyebrow={formatLongDate(today)}
  title={`${greetingFor(today)}, ${firstName}`}
  description="2 edições esperando revisão, nenhuma atrasada."
  highlights={[
    { label: 'Edições no total', value: '48' },
    { label: 'Publicadas', value: '81%' },
    { label: 'Inscritos', value: '1.240' },
  ]}
  actions={<NewEditionDialog />}
/>
<MetricGrid>
  <MetricCard
    label="Edições publicadas"
    value={formatNumber(summary.current.published)}
    icon={Globe}
    featured
    detail={<Trend change={summary.publishedChange} />}
    visual={<Sparkline values={series.map((day) => day.published)} className="h-14" />}
  />
</MetricGrid>
<PanelGrid>
  <TrendCard
    title="Produção"
    description="Edições criadas e publicadas por dia, nos últimos 30 dias."
    series={[
      { key: 'created', label: 'Criadas' },
      { key: 'published', label: 'Publicadas' },
    ]}
    data={series}
  />
  <BreakdownCard
    title="Situação"
    description="Todas as edições, por situação."
    unit="edições"
    slices={breakdown}
  />
</PanelGrid>
```

## Quando o projeto muda de assunto

O exemplo da base fala de "itens". Quando o projeto passa a ser sobre pedidos, edições, pacientes ou outro assunto, troque os dados e mantenha a estrutura inteira:

1. Reescreva os cálculos em `src/lib/insights.ts` para o assunto novo: resumo do período com comparação, série por dia, divisão por situação ou categoria e as listas.
2. Adapte `overview-metrics.tsx`, `overview-charts.tsx` e `overview-lists.tsx`, que só ligam esses cálculos aos blocos.
3. Não apague um card para simplificar. Se um número não faz sentido no assunto novo, troque por outro que faça.
4. Atualize `overview-skeleton.tsx` se a quantidade de cards mudar.

Um cadastro a mais no projeto (por exemplo, inscritos além de edições) ganha pelo menos um número e um card na Visão geral.

## Dados de exemplo

A Visão geral não pode abrir vazia nem cheia de zeros no modo demonstração, que é como a pessoa vê o projeto pela primeira vez.

- `src/lib/sample-items.ts` gera 100 dias de registros de exemplo, com datas contadas a partir de hoje e situações variadas. Um assunto novo ganha um arquivo igual, `src/lib/sample-<assunto>.ts`, usado pelo `src/server/demo-store.ts`.
- Espalhe os registros de exemplo pelos últimos 100 dias, com mais movimento nos dias úteis, para o gráfico de evolução ter forma e a comparação com o período anterior ter base.
- Com o banco conectado e ainda sem registros, cada card mostra o próprio estado vazio, com texto dizendo o que vai aparecer ali.

## Tema

O projeto abre no modo escuro, com o estilo `glass`: fundo com luzes em degradê, cards com um degradê leve, botões e gráficos em degradê. Esse é o visual que a pessoa espera: cor nos detalhes, sem card pintado inteiro com a cor da marca. Não troque por telas chapadas, sem cor, nem mude cor, estilo, modo nem fonte em `src/config/app.ts` sem a pessoa pedir: ajustar o tema para "combinar com o assunto" não é pedido dela. A pessoa troca tudo isso sozinha em Configurações > Aparência.

## Tela inicial diferente

Só quando a pessoa pedir, com as palavras dela, que `/app` seja outra coisa (um quadro, uma agenda), escreva o comentário `// tela-inicial-livre: <o que ela pediu>` em `src/app/(platform)/app/page.tsx`. Sem esse pedido, a Visão geral segue esta regra.
