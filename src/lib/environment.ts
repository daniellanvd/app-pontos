/*
  Onde o projeto está rodando. Só o site publicado é produção: na Vercel isso
  vem de VERCEL_ENV e, em outra hospedagem, de APP_ENV=production. O computador
  e as prévias da Vercel são o ambiente de teste.
*/
const current = () => process.env.APP_ENV || process.env.VERCEL_ENV;

export const isTestEnvironment = () => current() !== 'production';

/** Esquema do banco com os dados deste ambiente. Teste e produção não se misturam. */
export const dataSchemaName = () => (isTestEnvironment() ? 'teste' : 'public');

/** Esquema do que acompanha o login e vale igual nos dois ambientes. */
export const sharedSchemaName = 'compartilhado';
