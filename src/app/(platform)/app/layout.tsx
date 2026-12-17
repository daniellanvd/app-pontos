import type { ReactNode } from 'react';
import { cookies } from 'next/headers';

import { AccessProvider } from '@/components/access-provider';
import { AppSidebar } from '@/components/platform/app-sidebar';
import { PlatformHeader } from '@/components/platform/platform-header';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { isAuthConfigured } from '@/lib/env';
import { getAccess, requireUser } from '@/server/auth';
import { getViewer } from '@/server/queries/viewer';

const sidebarCookie = 'sidebar_state';

export default async function PlatformLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireUser();
  const [viewer, { permissions }] = await Promise.all([
    getViewer(),
    getAccess(),
  ]);
  const isSidebarOpen = (await cookies()).get(sidebarCookie)?.value !== 'false';

  return (
    <AccessProvider permissions={permissions}>
      <SidebarProvider defaultOpen={isSidebarOpen}>
        <AppSidebar viewer={viewer} canSignOut={isAuthConfigured()} />
        <SidebarInset className="min-w-0 bg-transparent">
          <PlatformHeader />
          <div className="page-gutter flex w-full min-w-0 flex-col gap-6 py-6">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </AccessProvider>
  );
}
