import { isDemoMode } from '@/lib/env';
import { isTestEnvironment } from '@/lib/environment';

const notices = {
  demo: {
    label: 'Modo demonstração',
    title:
      'Sem login e sem banco de dados. O que você cadastrar some ao reiniciar o projeto.',
  },
  test: {
    label: 'Ambiente de teste',
    title: 'Esta é a versão de teste. O site publicado não mostra este aviso.',
  },
};

type EnvironmentKind = keyof typeof notices;

/** Selo de aviso de ambiente, na cor de contraste do tema. */
export const EnvironmentNotice = ({ kind }: { kind: EnvironmentKind }) => (
  <span
    title={notices[kind].title}
    className="bg-contrast text-contrast-foreground inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[0.6875rem] leading-none font-semibold tracking-wider whitespace-nowrap uppercase"
  >
    {notices[kind].label}
  </span>
);

const currentKind = (): EnvironmentKind | null => {
  if (isDemoMode()) {
    return 'demo';
  }
  return isTestEnvironment() ? 'test' : null;
};

/**
 * Avisa no cabeçalho quando a pessoa não está no site publicado: sem login e
 * sem banco é o modo demonstração; com os serviços conectados, no computador
 * ou em uma prévia da Vercel, é o ambiente de teste. Em produção, some.
 */
export const EnvironmentBadge = () => {
  const kind = currentKind();
  return kind ? (
    <span className="ml-1 inline-flex">
      <EnvironmentNotice kind={kind} />
    </span>
  ) : null;
};
