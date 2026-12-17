// Abre o arquivo de chaves locais (.env.local) no editor de texto.
//   npm run chaves                    prepara o arquivo e abre
//   npm run chaves -- --so-preparar   prepara sem abrir
// Se o arquivo não existe, ele nasce como cópia do .env.example. Se já existe,
// nada é apagado: só entram no final os nomes que faltarem. Os valores nunca
// aparecem na saída.
import { spawn } from 'node:child_process';
import {
  appendFileSync,
  constants,
  copyFileSync,
  existsSync,
  readFileSync,
} from 'node:fs';

const EXAMPLE = '.env.example';
const LOCAL = '.env.local';
const KEY_LINE = /^\s*([A-Z][A-Z0-9_]*)\s*=(.*)$/;

const readEntries = (file) =>
  readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .map((line, index, lines) => {
      const [, name, value] = line.match(KEY_LINE) ?? [];
      return { name, value: value?.trim() ?? '', index, lines };
    })
    .filter(({ name }) => name);

// As linhas de comentário logo acima de uma chave dizem onde achar o valor.
const withGuidance = ({ name, index, lines }) => {
  let start = index;
  while (start > 0 && lines[start - 1].trim().startsWith('#')) {
    start--;
  }
  return [...lines.slice(start, index), `${name}=`].join('\n');
};

const openCommand = () => {
  if (process.platform === 'darwin') {
    return ['open', ['-t', LOCAL]];
  }
  if (process.platform === 'win32') {
    return ['notepad', [LOCAL]];
  }
  return ['xdg-open', [LOCAL]];
};

const openInEditor = () =>
  new Promise((resolve) => {
    const [command, args] = openCommand();
    const editor = spawn(command, args, { detached: true, stdio: 'ignore' });
    editor.once('error', () => resolve(false));
    editor.once('spawn', () => {
      editor.unref();
      resolve(true);
    });
  });

if (!existsSync(EXAMPLE)) {
  console.log(
    `Não achei o ${EXAMPLE}. Rode este comando na pasta principal do projeto.`,
  );
  process.exit(1);
}

const expected = readEntries(EXAMPLE);

if (existsSync(LOCAL)) {
  const present = new Set(readEntries(LOCAL).map(({ name }) => name));
  const missing = expected.filter(({ name }) => !present.has(name));
  console.log('O arquivo de chaves já existe. Nada foi apagado.');
  if (missing.length > 0) {
    const block = missing.map(withGuidance).join('\n\n');
    const lead = readFileSync(LOCAL, 'utf8').endsWith('\n') ? '\n' : '\n\n';
    appendFileSync(LOCAL, `${lead}${block}\n`);
    console.log(
      `Acrescentei no final os nomes que faltavam: ${missing.map(({ name }) => name).join(', ')}.`,
    );
  }
} else {
  copyFileSync(EXAMPLE, LOCAL, constants.COPYFILE_EXCL);
  console.log(`Arquivo de chaves criado a partir do ${EXAMPLE}.`);
}

const filled = new Set(
  readEntries(LOCAL)
    .filter(({ value }) => value)
    .map(({ name }) => name),
);
const empty = expected.filter(({ name }) => !filled.has(name));
console.log(
  empty.length > 0
    ? `Ainda sem valor: ${empty.map(({ name }) => name).join(', ')}.`
    : 'Todas as chaves do projeto têm valor.',
);

if (process.argv.includes('--so-preparar')) {
  process.exit(0);
}

console.log(
  (await openInEditor())
    ? `Abri o ${LOCAL} no editor de texto. Cole cada valor depois do sinal de igual, salve e feche.`
    : `Não consegui abrir o editor. Abra o arquivo ${LOCAL}, que fica na pasta principal do projeto.`,
);
