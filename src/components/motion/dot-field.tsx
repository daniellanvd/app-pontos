'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

const spacing = 26;
const reach = 170;
const offscreen = -9999;

interface Pointer {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

interface Frame {
  width: number;
  height: number;
  color: string;
}

const drawDots = (
  context: CanvasRenderingContext2D,
  frame: Frame,
  pointer: Pointer,
  seconds: number,
) => {
  context.clearRect(0, 0, frame.width, frame.height);
  context.fillStyle = frame.color;
  for (let y = spacing / 2; y < frame.height; y += spacing) {
    for (let x = spacing / 2; x < frame.width; x += spacing) {
      const wave =
        Math.sin(x * 0.011 + y * 0.017 - seconds * 0.85) *
        Math.sin(x * 0.004 - y * 0.006 + seconds * 0.4);
      const lift = Math.max(0, wave) ** 2;
      const distance = (x - pointer.x) ** 2 + (y - pointer.y) ** 2;
      const near = Math.exp(-distance / (2 * reach * reach));
      context.globalAlpha = Math.min(0.13 + lift * 0.5 + near * 0.75, 1);
      context.beginPath();
      context.arc(x, y, 1 + lift * 0.9 + near * 1.4, 0, Math.PI * 2);
      context.fill();
    }
  }
};

/**
 * Fundo de pontos que ondula devagar e acende perto do cursor. A cor vem do
 * texto do elemento: passe `text-primary` ou outra classe de cor do tema.
 */
export const DotField = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) {
      return;
    }
    const isStill = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const pointer: Pointer = {
      x: offscreen,
      y: offscreen,
      targetX: offscreen,
      targetY: offscreen,
    };
    const frame: Frame = { width: 0, height: 0, color: '' };
    let request = 0;
    let isVisible = false;
    let lastColorRead = 0;

    const measure = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      frame.width = canvas.clientWidth;
      frame.height = canvas.clientHeight;
      frame.color = getComputedStyle(canvas).color;
      canvas.width = frame.width * ratio;
      canvas.height = frame.height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawDots(context, frame, pointer, 0);
    };

    const tick = (time: number) => {
      if (time - lastColorRead > 1000) {
        frame.color = getComputedStyle(canvas).color;
        lastColorRead = time;
      }
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      drawDots(context, frame, pointer, time / 1000);
      request = isVisible ? requestAnimationFrame(tick) : 0;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - bounds.left;
      pointer.targetY = event.clientY - bounds.top;
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting && !isStill;
      if (isVisible && !request) {
        request = requestAnimationFrame(tick);
      }
    });
    viewObserver.observe(canvas);
    window.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(request);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn('dot-field', className)}
    />
  );
};
