import { CircleAlert } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { isDatabaseConfigured } from '@/lib/env';

/** Avisa que, sem banco conectado, o que for salvo aqui some ao reiniciar. */
export const StorageNotice = () =>
  isDatabaseConfigured() ? null : (
    <Alert>
      <CircleAlert aria-hidden className="text-warning" />
      <AlertTitle>As mudanças ainda não ficam guardadas</AlertTitle>
      <AlertDescription>
        Sem banco de dados conectado, o que você salvar aqui vale até o projeto
        reiniciar. Conecte o banco em Serviços para guardar de vez.
      </AlertDescription>
    </Alert>
  );
