import type { ItemStatus } from '@/lib/items';
import type { LandingSample, SampleRow } from '@/lib/landing-sample';

/** Quantas linhas aparecem na lista da cena. Uma a mais fica guardada, saindo por baixo. */
export const visibleRows = 4;
const keptRows = visibleRows + 1;
/** Posição do cursor sobre o botão "Novo item", acima da primeira linha. */
export const newItemRow = -1;
const stepsPerCycle = 6;

export interface SceneState {
  /** Passos já dados. Em cada ciclo: mira e cria, mira e inicia, mira e conclui. */
  step: number;
  rows: SampleRow[];
  queue: SampleRow[];
  created: number;
  done: number;
  bars: number[];
  cursorRow: number;
  /** Título do último item concluído, mostrado no aviso flutuante. */
  toast: string;
}

export const openScene = (sample: LandingSample): SceneState => ({
  step: 0,
  rows: sample.rows,
  queue: sample.queue,
  created: sample.created,
  done: sample.done,
  bars: sample.bars,
  cursorRow: newItemRow,
  toast: sample.rows.find((row) => row.status === 'done')?.title ?? '',
});

/** Diz se o último passo foi um clique, para desenhar o pulso no cursor. */
export const hasJustClicked = (state: SceneState) =>
  state.step > 0 && (state.step - 1) % 2 === 1;

const lastVisibleWith = (rows: SampleRow[], status: ItemStatus) =>
  rows.slice(0, visibleRows).findLastIndex((row) => row.status === status);

const aim = (state: SceneState, status: ItemStatus): SceneState => {
  const target = lastVisibleWith(state.rows, status);
  return target < 0 ? state : { ...state, cursorRow: target };
};

const addItem = (state: SceneState): SceneState => {
  const cycle = Math.floor(state.step / stepsPerCycle);
  const next = state.queue[cycle % state.queue.length];
  if (!next) {
    return state;
  }
  const lastBar = state.bars.at(-1) ?? 0;
  const startsNewDay = cycle % 3 === 2;
  return {
    ...state,
    rows: [{ ...next, id: `${next.id}-${cycle}` }, ...state.rows].slice(
      0,
      keptRows,
    ),
    created: state.created + 1,
    bars: startsNewDay
      ? [...state.bars.slice(1), 1]
      : [...state.bars.slice(0, -1), lastBar + 1],
  };
};

const moveRow = (
  state: SceneState,
  from: ItemStatus,
  to: ItemStatus,
): SceneState => {
  const target = state.rows[state.cursorRow];
  if (!target || target.status !== from) {
    return state;
  }
  const isDone = to === 'done';
  return {
    ...state,
    rows: state.rows.map((row) =>
      row.id === target.id ? { ...row, status: to } : row,
    ),
    done: isDone ? state.done + 1 : state.done,
    toast: isDone ? target.title : state.toast,
  };
};

const phases: ((state: SceneState) => SceneState)[] = [
  (state) => ({ ...state, cursorRow: newItemRow }),
  addItem,
  (state) => aim(state, 'open'),
  (state) => moveRow(state, 'open', 'in_progress'),
  (state) => aim(state, 'in_progress'),
  (state) => moveRow(state, 'in_progress', 'done'),
];

/** Dá o próximo passo do roteiro da cena. */
export const advanceScene = (state: SceneState): SceneState => ({
  ...phases[state.step % stepsPerCycle](state),
  step: state.step + 1,
});
