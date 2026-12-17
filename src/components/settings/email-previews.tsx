'use client';

import { EmailTextForm } from '@/components/settings/email-text-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { EmailPreview } from '@/server/email-previews';

/**
 * Os e-mails do sistema, um por aba: os campos de texto de um lado e, do
 * outro, a mensagem como chega na caixa de entrada.
 */
export const EmailPreviews = ({ previews }: { previews: EmailPreview[] }) => (
  <Tabs defaultValue={previews[0].id} className="min-w-0 gap-4">
    <TabsList
      aria-label="E-mails do sistema"
      className="max-w-full [scrollbar-width:none] justify-start overflow-x-auto overflow-y-hidden"
    >
      {previews.map(({ id, label }) => (
        <TabsTrigger key={id} value={id} className="px-3">
          {label}
        </TabsTrigger>
      ))}
    </TabsList>
    {previews.map(({ id, label, when, html, editable }) => (
      <TabsContent key={id} value={id} className="grid gap-4">
        <p className="text-muted-foreground text-sm text-pretty">{when}</p>
        <div className="grid gap-6 @4xl:grid-cols-2 @4xl:items-start">
          {editable && (
            <EmailTextForm
              key={JSON.stringify(editable.text)}
              editable={editable}
            />
          )}
          <div className="grid gap-2">
            {editable && (
              <p className="text-sm">
                <span className="text-muted-foreground">Assunto: </span>
                <span className="font-medium">{editable.subject}</span>
              </p>
            )}
            <iframe
              title={`Prévia do e-mail: ${label}`}
              srcDoc={html}
              sandbox=""
              className="h-[30rem] w-full rounded-lg border"
            />
          </div>
        </div>
      </TabsContent>
    ))}
  </Tabs>
);
