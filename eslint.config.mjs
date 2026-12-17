import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const baseComponents = 'src/components/ui';

const nativeElement = (tag, replacement) => ({
  selector: `JSXOpeningElement[name.name='${tag}']`,
  message: `Não use <${tag}> do navegador fora de ${baseComponents}. ${replacement}`,
});

// Padrões do projeto que o check barra. A explicação de cada um está em
// .agents/rules/padroes-do-projeto.md.
const projectPatterns = {
  files: ['src/**/*.{ts,tsx}'],
  ignores: [`${baseComponents}/**`],
  rules: {
    'max-lines': [
      'error',
      { max: 300, skipBlankLines: true, skipComments: true },
    ],
    'max-depth': ['error', 3],
    'no-nested-ternary': 'error',
    'no-restricted-syntax': [
      'error',
      nativeElement('select', 'Use Select, de @/components/ui/select.'),
      nativeElement(
        'table',
        'Use DataTable, de @/components/data-table, com o hook useDataTable.',
      ),
      nativeElement(
        'input',
        'Use Input, Checkbox ou Switch, de @/components/ui.',
      ),
      nativeElement('textarea', 'Use Textarea, de @/components/ui/textarea.'),
      nativeElement('button', 'Use Button, de @/components/ui/button.'),
      nativeElement('label', 'Use FieldLabel, de @/components/ui/field.'),
      nativeElement('dialog', 'Use Dialog ou AlertDialog, de @/components/ui.'),
      {
        selector:
          "JSXAttribute[name.name='className'] Literal[value=/\\[#[0-9a-fA-F]{3,8}\\]/]",
        message:
          'Não fixe cor em hexadecimal. Use os tokens do tema descritos em DESIGN.md.',
      },
    ],
  },
};

const standardTablePath = {
  name: '@/components/ui/table',
  message:
    'Listagens usam DataTable, de @/components/data-table, com o hook useDataTable.',
};

const standardTable = {
  files: ['src/**/*.{ts,tsx}'],
  ignores: [`${baseComponents}/**`, 'src/components/data-table/**'],
  rules: {
    'no-restricted-imports': ['error', { paths: [standardTablePath] }],
  },
};

// Tabela criada direto com pgTable cairia no esquema de produção mesmo no
// ambiente de teste. Só src/server/db/tables.ts escolhe o esquema.
const environmentTables = {
  files: ['src/server/**/*.ts'],
  ignores: ['src/server/db/tables.ts'],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          standardTablePath,
          {
            name: 'drizzle-orm/pg-core',
            importNames: ['pgTable', 'pgEnum', 'pgSchema'],
            message:
              'Use dataTable e dataEnum, de src/server/db/tables.ts, para a tabela ficar no esquema do ambiente (teste ou produção).',
          },
        ],
      },
    ],
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores(['.next/**', 'node_modules/**', 'next-env.d.ts']),
  {
    linterOptions: { noInlineConfig: true },
    rules: {
      curly: ['error', 'all'],
      '@next/next/no-img-element': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  projectPatterns,
  standardTable,
  environmentTables,
]);
