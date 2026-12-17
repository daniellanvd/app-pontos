/** Primeiro valor de um parâmetro do endereço, ou texto vazio quando não veio. */
export const firstParam = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? '';
