import type { CSSProperties } from 'react';
import { Sparkle } from 'lucide-react';

import { landingContent } from '@/config/landing';
import { cn } from '@/lib/utils';

const shift = (amount: string) => ({ '--shift': amount }) as CSSProperties;

/**
 * Duas faixas de palavras grandes correndo em sentidos opostos. O texto são os
 * títulos dos benefícios de `src/config/landing.ts`, então acompanha o que a
 * página promete.
 */
export const Marquee = () => {
  const phrases = landingContent.benefits.items.map((item) => item.title);
  if (phrases.length < 3) {
    return null;
  }
  const middle = Math.ceil(phrases.length / 2);
  const rows = [
    phrases,
    [...phrases.slice(middle), ...phrases.slice(0, middle)],
  ];

  return (
    <div
      aria-hidden
      data-reveal
      className="marquee grid gap-1 overflow-hidden pt-14 pb-4 sm:gap-3 sm:pt-20 sm:pb-8"
    >
      {rows.map((row, rowIndex) => (
        <div
          key={row[0]}
          style={shift(rowIndex === 0 ? '4%' : '-4%')}
          className="marquee-shift"
        >
          <div
            data-direction={rowIndex === 1 ? 'reverse' : undefined}
            className="marquee-track motion-loop"
          >
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex shrink-0 items-center">
                {row.map((phrase, index) => (
                  <li
                    key={phrase}
                    className="font-heading flex items-center gap-8 pr-8 text-[clamp(2.5rem,7vw,5.75rem)] leading-[1.15] font-semibold tracking-tight whitespace-nowrap sm:gap-12 sm:pr-12"
                  >
                    <span
                      className={cn(
                        (index + rowIndex) % 2 === 1 && 'text-outline',
                      )}
                    >
                      {phrase}
                    </span>
                    <Sparkle className="text-brand-ink size-[0.36em] shrink-0 fill-current" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
