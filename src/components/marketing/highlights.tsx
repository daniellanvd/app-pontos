import { landingContent } from '@/config/landing';
import { revealDelay } from '@/lib/motion';

/** Linha de destaques que fecha o topo da página, sem caixas, sobre o arco de luz. */
export const Highlights = () => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
    <ul
      aria-label="Destaques"
      className="grid sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] sm:gap-x-10"
    >
      {landingContent.highlights.map(
        ({ icon: Icon, title, description }, index) => (
          <li
            key={title}
            data-reveal
            style={revealDelay(index)}
            className="flex items-start gap-4 border-b py-6 sm:border-b-0 sm:py-8"
          >
            <Icon
              aria-hidden
              className="text-brand-ink mt-0.5 size-5 shrink-0"
            />
            <div className="grid gap-1">
              <p className="font-medium">{title}</p>
              <p className="text-muted-foreground text-sm text-pretty">
                {description}
              </p>
            </div>
          </li>
        ),
      )}
    </ul>
  </div>
);
