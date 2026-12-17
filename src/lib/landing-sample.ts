import { householdExamples } from '@/config/landing';
import { buildRoles } from '@/lib/access';
import {
  buildDailySeries,
  describeDeadline,
  summarizePeriod,
  upcomingDeadlines,
} from '@/lib/insights';
import { dayKey } from '@/lib/format';
import type { Item, ItemStatus } from '@/lib/items';
import {
  createSampleItems,
  samplePeople,
  sampleReferenceDate,
} from '@/lib/sample-items';

const period = 30;
const barCount = 12;

export interface SampleRow {
  id: string;
  title: string;
  category: string;
  status: ItemStatus;
}

export interface LandingSample {
  /** Linhas que abrem a cena do topo, da mais nova para a mais antiga. */
  rows: SampleRow[];
  /** Itens que vão entrando na cena, um por vez. */
  queue: SampleRow[];
  created: number;
  done: number;
  doneChange: number | null;
  /** Itens criados por dia nos últimos dias, para os gráficos de barras. */
  bars: number[];
  deadlines: { title: string; label: string; isToday: boolean }[];
  /** Uma busca de exemplo: o termo e quatro linhas, duas delas encontradas. */
  search: { query: string; rows: (SampleRow & { isMatch: boolean })[] };
  people: { name: string; role: string }[];
}

const toRow = ({ id, title, category, status }: Item): SampleRow => ({
  id,
  title,
  category,
  status,
});

const firstWith = (items: Item[], status: ItemStatus, count: number) =>
  items.filter((item) => item.status === status).slice(0, count);

const lastWord = (title: string) => title.split(' ').at(-1) ?? '';

/** Escolhe um termo que aparece em dois itens e intercala com dois que não têm. */
const buildSearch = (items: Item[]): LandingSample['search'] => {
  const titles = new Map<string, Item>();
  for (const item of items) {
    titles.set(item.title, item);
  }
  const unique = [...titles.values()];
  const term = unique
    .map((item) => lastWord(item.title))
    .find(
      (word) =>
        unique.filter((item) => lastWord(item.title) === word).length > 1,
    );
  const matches = unique.filter((item) => lastWord(item.title) === term);
  const others = unique.filter((item) => lastWord(item.title) !== term);
  const rows = [others[0], matches[0], others[1], matches[1]].flatMap((item) =>
    item ? [{ ...toRow(item), isMatch: lastWord(item.title) === term }] : [],
  );
  return { query: (term ?? '').toLowerCase(), rows };
};

/** Os próximos prazos, um por dia, para a lista não repetir o mesmo aviso. */
const buildDeadlines = (items: Item[]): LandingSample['deadlines'] => {
  const today = dayKey(sampleReferenceDate);
  const upcoming = upcomingDeadlines(
    items.filter((item) => (item.dueDate ?? '') >= today),
    sampleReferenceDate,
    items.length,
  );
  const byDay = new Map(
    upcoming.reverse().map((deadline) => [deadline.daysLeft, deadline]),
  );
  return [...byDay.values()]
    .sort((first, second) => first.daysLeft - second.daysLeft)
    .slice(0, 3)
    .map(({ item, daysLeft }) => ({
      title: item.title,
      label: describeDeadline(daysLeft),
      isToday: daysLeft === 0,
    }));
};

// Só a vitrine usa os exemplos da casa. Datas e situações vêm da demonstração.
export const createLandingItems = () =>
  createSampleItems(sampleReferenceDate).map((item, index) => ({
    ...item,
    ...householdExamples[index % householdExamples.length],
  }));

const build = (): LandingSample => {
  const items = createLandingItems();
  const summary = summarizePeriod(items, period, sampleReferenceDate);
  const series = buildDailySeries(items, period, sampleReferenceDate);
  const opening = [
    ...firstWith(items, 'open', 1),
    ...firstWith(items, 'in_progress', 2),
    ...firstWith(items, 'done', 2),
  ];
  const used = new Set(opening.map((item) => item.title));
  const queue: Item[] = [];
  for (const item of items) {
    if (queue.length === 8) {
      break;
    }
    if (!used.has(item.title)) {
      used.add(item.title);
      queue.push(item);
    }
  }
  const [admin, member] = buildRoles([]);

  return {
    rows: opening.map(toRow),
    queue: queue.map((item) => ({ ...toRow(item), status: 'open' })),
    created: summary.current.created,
    done: summary.current.done,
    doneChange: summary.doneChange,
    bars: series.slice(-barCount).map((point) => point.created),
    deadlines: buildDeadlines(items),
    search: buildSearch(items),
    people: samplePeople.map((name, index) => ({
      name,
      role: index === 0 ? admin.name : member.name,
    })),
  };
};

let cached: LandingSample | null = null;

/**
 * Dados de exemplo da página inicial. Saem dos mesmos itens do modo
 * demonstração, então a página mostra o que o painel mostraria.
 */
export const getLandingSample = (): LandingSample => {
  cached ??= build();
  return cached;
};
