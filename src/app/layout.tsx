import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import '@fontsource-variable/geist/wght.css';
import '@fontsource-variable/nunito/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import './globals.css';

import { ProjectProvider } from '@/components/project-provider';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { env } from '@/lib/env';
import { buildThemeVariables } from '@/lib/theme';
import { getProject } from '@/server/queries/project';

// Endereço público do projeto. Na Vercel vem pronto; no computador é o local.
const siteUrl = env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const generateMetadata = async (): Promise<Metadata> => {
  const { name, tagline } = await getProject();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: `%s | ${name}` },
    description: tagline,
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: name,
      title: name,
      description: tagline,
    },
  };
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { name, tagline, contactEmail, logo, theme } = await getProject();

  return (
    <html
      lang="pt-BR"
      data-style={theme.style}
      data-font={theme.font}
      style={buildThemeVariables(theme)}
      suppressHydrationWarning
    >
      <body>
        <ProjectProvider project={{ name, tagline, contactEmail, logo }}>
          <ThemeProvider defaultMode={theme.mode} projectName={name}>
            <TooltipProvider>{children}</TooltipProvider>
            <Toaster richColors position="top-center" />
          </ThemeProvider>
        </ProjectProvider>
      </body>
    </html>
  );
}
