'use client';

import { useEffect } from 'react';

const revealSelector = '[data-reveal]';
const pointerSelector = '[data-spotlight], [data-pointer]';
const tiltSelector = '[data-tilt]';
const magneticSelector = '[data-magnetic]';
const magneticPull = 0.18;

const closest = (event: PointerEvent, selector: string) =>
  (event.target as Element | null)?.closest<HTMLElement>(selector) ?? null;

/** Guarda a posição do cursor dentro do painel, para a luz que o acompanha. */
const trackPointer = (event: PointerEvent) => {
  const panel = closest(event, pointerSelector);
  if (!panel) {
    return;
  }
  const bounds = panel.getBoundingClientRect();
  panel.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
  panel.style.setProperty('--my', `${event.clientY - bounds.top}px`);
};

/** Posição do cursor de -1 a 1 dentro do bloco, para inclinar o que estiver nele. */
const trackTilt = (event: PointerEvent) => {
  const stage = closest(event, tiltSelector);
  if (!stage) {
    return;
  }
  const bounds = stage.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  stage.style.setProperty('--tilt-x', x.toFixed(3));
  stage.style.setProperty('--tilt-y', y.toFixed(3));
};

/** Puxa o elemento um pouco na direção do cursor. */
const trackMagnet = (event: PointerEvent) => {
  const magnet = closest(event, magneticSelector);
  if (!magnet) {
    return;
  }
  const bounds = magnet.getBoundingClientRect();
  const x = event.clientX - bounds.left - bounds.width / 2;
  const y = event.clientY - bounds.top - bounds.height / 2;
  magnet.style.setProperty('--pull-x', `${(x * magneticPull).toFixed(1)}px`);
  magnet.style.setProperty('--pull-y', `${(y * magneticPull).toFixed(1)}px`);
};

const release = (event: PointerEvent) => {
  const leftFor = event.relatedTarget as Node | null;
  const stage = closest(event, tiltSelector);
  if (stage && !stage.contains(leftFor)) {
    stage.style.removeProperty('--tilt-x');
    stage.style.removeProperty('--tilt-y');
  }
  const magnet = closest(event, magneticSelector);
  if (magnet && !magnet.contains(leftFor)) {
    magnet.style.removeProperty('--pull-x');
    magnet.style.removeProperty('--pull-y');
  }
};

/**
 * Liga o movimento da página. Marca cada bloco com `data-reveal` quando ele
 * entra na tela e passa a posição do cursor para os efeitos que dependem dele:
 * `data-spotlight` (luz), `data-pointer` (só a posição), `data-tilt`
 * (inclinação) e `data-magnetic` (botão que acompanha o cursor).
 * Sem JavaScript, nada fica escondido.
 */
export const MotionObserver = () => {
  useEffect(() => {
    const root = document.documentElement;
    const targets = [...document.querySelectorAll<HTMLElement>(revealSelector)];
    const fold = window.innerHeight * 0.92;

    for (const target of targets) {
      if (target.getBoundingClientRect().top < fold) {
        target.dataset.revealed = 'seen';
      }
    }
    root.dataset.motion = 'on';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          target.toggleAttribute('data-inview', entry.isIntersecting);
          if (entry.isIntersecting && !target.dataset.revealed) {
            target.dataset.revealed = 'in';
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    for (const target of targets) {
      observer.observe(target);
    }

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const handlePointerMove = (event: PointerEvent) => {
      trackPointer(event);
      if (hasFinePointer) {
        trackTilt(event);
        trackMagnet(event);
      }
    };
    document.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    document.addEventListener('pointerout', release, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerout', release);
      delete root.dataset.motion;
    };
  }, []);

  return null;
};
