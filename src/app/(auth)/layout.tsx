import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';

import { AuthShell } from '@/components/auth-shell';
import { platformHome } from '@/config/navigation';
import { isAuthConfigured } from '@/lib/env';

export default function AuthLayout({ children }: { children: ReactNode }) {
  if (!isAuthConfigured()) {
    redirect(platformHome);
  }

  return <AuthShell>{children}</AuthShell>;
}
