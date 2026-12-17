import {
  CircleAlert,
  CircleCheck,
  Database,
  KeyRound,
  Mail,
  type LucideIcon,
} from 'lucide-react';

import { IconTile } from '@/components/ui/icon-tile';
import {
  isAuthConfigured,
  isDatabaseConfigured,
  isEmailConfigured,
} from '@/lib/env';
import { cn } from '@/lib/utils';

interface Service {
  name: string;
  icon: LucideIcon;
  connected: boolean;
  connectedText: string;
  pendingText: string;
  request: string;
}

const listServices = (): Service[] => [
  {
    name: 'Login',
    icon: KeyRound,
    connected: isAuthConfigured(),
    connectedText: 'As pessoas entram com e-mail e senha, pelo Supabase.',
    pendingText: 'Sem login, qualquer pessoa abre o painel.',
    request: 'Conecte o login do Supabase seguindo o README.',
  },
  {
    name: 'Banco de dados',
    icon: Database,
    connected: isDatabaseConfigured(),
    connectedText: 'Os dados ficam guardados no seu banco, no Supabase.',
    pendingText: 'Os itens são de exemplo e somem ao reiniciar.',
    request: 'Conecte o banco do Supabase seguindo o README.',
  },
  {
    name: 'E-mail',
    icon: Mail,
    connected: isEmailConfigured(),
    connectedText: 'O sistema consegue enviar e-mails, pelo Resend.',
    pendingText: 'Nenhum e-mail é enviado.',
    request: 'Conecte o Resend seguindo o README.',
  },
];

export const connectedServicesCount = () =>
  listServices().filter((service) => service.connected).length;

export const servicesTotal = 3;

interface StatusPillProps {
  ok: boolean;
  okText?: string;
  pendingText?: string;
}

/** Selo de situação de um serviço ou de um recurso: verde quando está pronto. */
export const StatusPill = ({
  ok,
  okText = 'Conectado',
  pendingText = 'Pendente',
}: StatusPillProps) => {
  const Icon = ok ? CircleCheck : CircleAlert;
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        ok
          ? 'border-success/25 bg-success/10 text-success'
          : 'border-warning/25 bg-warning/10 text-warning',
      )}
    >
      <Icon aria-hidden className="size-3.5" />
      {ok ? okText : pendingText}
    </span>
  );
};

export const ServicesList = () => (
  <ul className="grid gap-3">
    {listServices().map((service) => (
      <li
        key={service.name}
        className="bg-muted/40 flex items-start gap-3 rounded-xl border p-4"
      >
        <IconTile icon={service.icon} />
        <div className="grid min-w-0 flex-1 gap-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-medium">{service.name}</p>
            <StatusPill ok={service.connected} />
          </div>
          <p className="text-muted-foreground text-sm">
            {service.connected ? service.connectedText : service.pendingText}
          </p>
          {!service.connected && (
            <p className="text-sm">
              Peça à sua IA:{' '}
              <span className="text-brand-ink font-medium">
                “{service.request}”
              </span>
            </p>
          )}
        </div>
      </li>
    ))}
  </ul>
);
