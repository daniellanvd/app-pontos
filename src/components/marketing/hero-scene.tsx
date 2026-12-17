'use client';

import { useEffect, useReducer, useRef, type CSSProperties } from 'react';
import {
  Bell,
  Check,
  CircleCheck,
  LayoutDashboard,
  ListChecks,
  MousePointer2,
  Plus,
  Search,
  Settings,
} from 'lucide-react';

import { ItemStatusBadge } from '@/components/items/item-status-badge';
import {
  advanceScene,
  hasJustClicked,
  openScene,
  visibleRows,
} from '@/components/marketing/hero-scene-state';
import { SceneChip } from '@/components/marketing/scene-chip';
import { useProject } from '@/components/project-provider';
import { formatNumber } from '@/lib/format';
import type { LandingSample, SampleRow } from '@/lib/landing-sample';
import { cn } from '@/lib/utils';

const stepInterval = 1000;
// Sem desfoque dentro da janela: desfoque aninhado em um elemento inclinado
// falha em alguns navegadores.
const sceneStyle = { '--surface-blur': 'none' } as CSSProperties;
const listStyle = {
  height: `calc(var(--row-h) * ${visibleRows})`,
} as CSSProperties;
const rowAt = (index: number) => ({ '--row': index }) as CSSProperties;
const scale = (axis: 'X' | 'Y', amount: number) => ({
  transform: `scale${axis}(${Math.min(Math.max(amount, 0.06), 1)})`,
});

const railIcons = [
  { name: 'overview', icon: LayoutDashboard },
  { name: 'items', icon: ListChecks },
  { name: 'settings', icon: Settings },
];

const SceneRow = ({ row, index }: { row: SampleRow; index: number }) => {
  const isDone = row.status === 'done';
  return (
    <div
      style={rowAt(index)}
      className="scene-row flex items-center gap-3 border-b px-1"
    >
      <span
        className={cn(
          'grid size-5 shrink-0 place-items-center rounded-full border',
          isDone && 'brand-surface border-transparent',
        )}
      >
        {isDone && <Check className="pop size-3" strokeWidth={3} />}
      </span>
      <span
        className={cn(
          'truncate text-sm font-medium',
          isDone && 'text-muted-foreground',
        )}
      >
        {row.title}
      </span>
      <span className="text-muted-foreground hidden text-xs sm:block lg:hidden xl:block">
        {row.category}
      </span>
      <span key={row.status} className="pop ml-auto">
        <ItemStatusBadge status={row.status} />
      </span>
    </div>
  );
};

/**
 * Cena viva do topo da página inicial: uma janela do sistema em que itens
 * entram, andam e são concluídos sozinhos. Usa os itens de exemplo e o selo
 * de situação de verdade, então acompanha o visual da área logada.
 */
export const HeroScene = ({ sample }: { sample: LandingSample }) => {
  const { name } = useProject();
  const rootRef = useRef<HTMLDivElement>(null);
  const [scene, advance] = useReducer(advanceScene, sample, openScene);

  useEffect(() => {
    const root = rootRef.current;
    const isStill = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!root || isStill) {
      return;
    }
    let isVisible = false;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(root);
    const interval = window.setInterval(() => {
      if (isVisible && !document.hidden) {
        advance();
      }
    }, stepInterval);
    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, []);

  const highestBar = Math.max(...scene.bars, 1);
  const [deadline] = sample.deadlines;
  const doneShare = scene.created > 0 ? scene.done / scene.created : 0;

  return (
    <div
      ref={rootRef}
      aria-hidden
      inert
      style={sceneStyle}
      className="scene scene-enter relative w-full min-[1400px]:w-[124%] lg:w-[104%] xl:w-[112%]"
    >
      <div className="brand-surface glow-pulse absolute inset-[14%] -z-10 rounded-full opacity-30 blur-[100px]" />
      <div className="scene-tilt relative">
        <div className="scene-window bg-popover overflow-hidden rounded-2xl text-left">
          <div className="flex items-center gap-2 border-b px-4 py-3">
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="bg-foreground/15 size-2.5 rounded-full" />
            <span className="text-muted-foreground ml-2 truncate text-xs">
              {name}
            </span>
            <span className="text-muted-foreground bg-muted ml-auto hidden items-center gap-2 rounded-full px-3 py-1 text-xs sm:flex">
              <Search className="size-3" />
              Buscar
            </span>
          </div>
          <div className="flex">
            <div className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r py-4 sm:flex">
              {railIcons.map(({ name: iconName, icon: Icon }, index) => (
                <span
                  key={iconName}
                  className={cn(
                    'grid size-9 place-items-center rounded-xl',
                    index === 1
                      ? 'brand-surface brand-glow'
                      : 'text-muted-foreground',
                  )}
                >
                  <Icon className="size-4" />
                </span>
              ))}
            </div>
            <div className="grid min-w-0 flex-1 gap-3 p-4 sm:p-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card grid gap-2.5 rounded-xl border p-3.5">
                  <p className="text-muted-foreground text-xs font-medium">
                    Novos itens
                  </p>
                  <p className="text-2xl leading-none font-semibold tabular-nums">
                    <span key={scene.created} className="count-in">
                      {formatNumber(scene.created)}
                    </span>
                  </p>
                  <div className="flex h-8 items-end gap-1">
                    {scene.bars.map((bar, index) => (
                      <span
                        key={index}
                        style={scale('Y', bar / highestBar)}
                        className="bar-y bg-primary/70 h-full flex-1 rounded-sm"
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-card grid content-between gap-2.5 rounded-xl border p-3.5">
                  <p className="text-muted-foreground text-xs font-medium">
                    Concluídos
                  </p>
                  <p className="text-2xl leading-none font-semibold tabular-nums">
                    <span key={scene.done} className="count-in">
                      {formatNumber(scene.done)}
                    </span>
                  </p>
                  <div className="grid gap-1.5">
                    <div className="bg-muted h-1.5 overflow-hidden rounded-full">
                      <span
                        style={scale('X', doneShare)}
                        className="bar-x brand-surface block h-full rounded-full"
                      />
                    </div>
                    <p className="text-muted-foreground text-xs tabular-nums">
                      {Math.round(Math.min(doneShare, 1) * 100)}% do que entrou
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="flex h-[var(--row-h)] items-center justify-between">
                  <p className="text-sm font-semibold">Itens</p>
                  <span className="brand-surface inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium">
                    <Plus className="size-3.5" />
                    Novo item
                  </span>
                </div>
                <div style={listStyle} className="relative overflow-hidden">
                  {scene.rows.map((row, index) => (
                    <SceneRow key={row.id} row={row} index={index} />
                  ))}
                </div>
                <div style={rowAt(scene.cursorRow)} className="scene-cursor">
                  {hasJustClicked(scene) && (
                    <span
                      key={scene.step}
                      className="click-ring bg-primary/60 absolute -top-2 -left-2 size-6 rounded-full"
                    />
                  )}
                  <MousePointer2 className="fill-foreground stroke-background relative size-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="scene-lift absolute -bottom-7 -left-5 z-10 hidden sm:block lg:-left-12">
          <div key={scene.toast} className="toast-in">
            <SceneChip
              icon={<CircleCheck className="size-4" />}
              title={scene.toast}
              detail="Concluído agora"
            />
          </div>
        </div>
        {deadline && (
          <div className="scene-lift-far absolute -top-12 right-6 z-10 hidden sm:block">
            <div className="float-b">
              <SceneChip
                tone="warning"
                icon={<Bell className="bell-ring size-4" />}
                title={deadline.title}
                detail={deadline.label}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
