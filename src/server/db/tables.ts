import { pgEnum, pgSchema, pgTable } from 'drizzle-orm/pg-core';

import { dataSchemaName, sharedSchemaName } from '../../lib/environment';

/*
  O mesmo banco guarda os dois ambientes, cada um em um esquema:
  - `public`: dados do site publicado;
  - `teste`: dados do computador e das prévias;
  - `compartilhado`: papéis e configurações do projeto, que acompanham o
    login e por isso são os mesmos nos dois.
  Tabela de cadastro usa `dataTable` e cai sozinha no esquema certo.
  `sharedTable` é só para o que precisa ser igual nos dois ambientes.
*/
const name = dataSchemaName();

export const dataSchema = name === 'public' ? null : pgSchema(name);
export const sharedSchema = pgSchema(sharedSchemaName);

export const dataTable = (dataSchema?.table ?? pgTable) as typeof pgTable;
export const dataEnum = (
  dataSchema ? dataSchema.enum.bind(dataSchema) : pgEnum
) as typeof pgEnum;
export const sharedTable = sharedSchema.table as unknown as typeof pgTable;
