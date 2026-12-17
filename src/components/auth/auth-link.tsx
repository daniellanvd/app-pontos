import type { ReactNode } from 'react';
import Link from 'next/link';

interface AuthLinkProps {
  href: string;
  children: ReactNode;
}

/** Link de texto das telas de login, na cor do projeto. */
export const AuthLink = ({ href, children }: AuthLinkProps) => (
  <Link
    href={href}
    className="text-brand-ink rounded-sm font-medium underline-offset-4 hover:underline"
  >
    {children}
  </Link>
);
