export type ActionResult =
  | {
      ok: true;
      message: string;
      /** Endereço para a pessoa copiar, quando a ação gera um, como um convite. */
      link?: string;
    }
  | { ok: false; error: string };

export const succeeded = (message: string, link?: string): ActionResult => ({
  ok: true,
  message,
  ...(link ? { link } : {}),
});

export const failed = (error: string): ActionResult => ({ ok: false, error });
