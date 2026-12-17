'use client';

import { useEffect, useRef } from 'react';
import { Search } from 'lucide-react';

import { Input } from '@/components/ui/input';

const typingTags = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (typingTags.has(target.tagName) || target.isContentEditable);

/** Busca do cabeçalho. A tecla "/" leva o cursor para o campo. */
export const HeaderSearch = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const hasModifier = event.metaKey || event.ctrlKey || event.altKey;
      if (event.key !== '/' || hasModifier || isTyping(event.target)) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <form
      action="/app/itens"
      role="search"
      className="relative ml-1 hidden w-full max-w-sm sm:block"
    >
      <Search
        aria-hidden
        className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
      />
      <Input
        ref={inputRef}
        type="search"
        name="busca"
        maxLength={80}
        placeholder="Buscar item"
        aria-label="Buscar item pelo nome"
        aria-keyshortcuts="/"
        className="bg-card h-9 pr-10 pl-9"
      />
      <kbd
        aria-hidden
        className="text-muted-foreground bg-background/60 pointer-events-none absolute top-1/2 right-2 grid h-5 min-w-5 -translate-y-1/2 place-items-center rounded-sm border px-1 font-sans text-[0.6875rem] font-medium"
      >
        /
      </kbd>
    </form>
  );
};
