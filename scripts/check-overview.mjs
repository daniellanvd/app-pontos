// Confere se a Visão geral (/app) tem números com comparação e gráficos.
// Roda dentro do `npm run check`.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const page = join(src, 'app/(platform)/app/page.tsx');
const freeMarker = 'tela-inicial-livre';

// Blocos prontos: a conferência olha quem os usa, não como são feitos.
const kit = [
  'components/ui/',
  'components/charts/',
  'components/data-table/',
  'components/dashboard/chart-cards.tsx',
  'components/dashboard/list-card.tsx',
  'components/dashboard/metric-card.tsx',
  'components/dashboard/dashboard-grid.tsx',
  'components/dashboard/dashboard-hero.tsx',
  'components/dashboard/trend.tsx',
];

const requirements = [
  {
    tags: ['DashboardHero'],
    missing:
      'Falta a faixa de destaque no topo. Use `DashboardHero` com a saudação, a frase do que pede atenção, até três destaques e a ação principal.',
  },
  {
    tags: ['MetricCard'],
    missing:
      'Faltam os números principais. Use quatro `MetricCard` dentro de um `MetricGrid`, cada um com um `Trend` e um `Sparkline` ou `MetricProgress`, o primeiro com `featured`.',
  },
  {
    tags: ['TrendCard', 'AreaChart'],
    missing:
      'Falta o gráfico de evolução no tempo. Use `TrendCard` com os últimos 30 dias.',
  },
  {
    tags: ['BreakdownCard', 'BarsCard', 'DonutChart', 'BarChart'],
    missing:
      'Falta um gráfico de divisão ou de comparação. Use `BreakdownCard` (rosca) ou `BarsCard` (barras).',
  },
];

const resolveImport = (from, specifier) => {
  let base = null;
  if (specifier.startsWith('@/')) {
    base = join(src, specifier.slice(2));
  } else if (specifier.startsWith('.')) {
    base = resolve(dirname(from), specifier);
  }
  if (!base) {
    return null;
  }
  const options = [`${base}.tsx`, `${base}.ts`, join(base, 'index.tsx')];
  return options.find((file) => existsSync(file)) ?? null;
};

const isScreenFile = (file) => {
  const path = relative(src, file);
  return (
    path.startsWith('components/') &&
    !kit.some((entry) => path.startsWith(entry))
  );
};

const importPattern = /from\s+['"]([^'"]+)['"]/g;
const tagPattern = /<([A-Z][A-Za-z0-9]*)/g;

const collectTags = (start) => {
  const tags = new Set();
  const seen = new Set();
  const queue = [start];
  while (queue.length > 0) {
    const file = queue.pop();
    if (seen.has(file)) {
      continue;
    }
    seen.add(file);
    const code = readFileSync(file, 'utf8');
    for (const [, tag] of code.matchAll(tagPattern)) {
      tags.add(tag);
    }
    for (const [, specifier] of code.matchAll(importPattern)) {
      const target = resolveImport(file, specifier);
      if (target && isScreenFile(target)) {
        queue.push(target);
      }
    }
  }
  return tags;
};

if (!existsSync(page)) {
  process.exit(0);
}

if (readFileSync(page, 'utf8').includes(freeMarker)) {
  console.log('Visão geral: tela inicial livre, a pedido da pessoa.');
  process.exit(0);
}

const tags = collectTags(page);
const problems = requirements.filter(
  ({ tags: accepted }) => !accepted.some((tag) => tags.has(tag)),
);

if (problems.length > 0) {
  console.error('\nA Visão geral (/app) está incompleta:\n');
  for (const { missing } of problems) {
    console.error(`  - ${missing}`);
  }
  console.error(
    '\nOs blocos estão em src/components/dashboard e a receita em .agents/rules/visao-geral.md.',
  );
  console.error(
    'No modo demonstração os gráficos também precisam de dados de exemplo.\n',
  );
  process.exit(1);
}

console.log('Visão geral: destaque, números e gráficos no lugar.');
