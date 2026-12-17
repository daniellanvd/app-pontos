// Aplica as tabelas de src/server/db/schema.ts no banco.
//   npm run db:push            ambiente de teste (esquema teste)
//   npm run db:push:producao   site publicado (esquema public)
// O que vier depois de `--` segue para o drizzle-kit, como `-- --force`.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const isProduction = process.argv[2] === 'producao';
const extraArgs = process.argv.slice(isProduction ? 3 : 2);
const command = isProduction ? 'npm run db:push:producao' : 'npm run db:push';
const place = isProduction
  ? 'na produção (esquema public)'
  : 'no ambiente de teste (esquema teste)';

if (existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

if (!process.env.DATABASE_URL) {
  console.log(
    'Banco ainda não conectado: nada a aplicar. O projeto segue em modo demonstração.',
  );
  process.exit(0);
}

console.log(`Aplicando as tabelas ${place}.`);

// Com uma pessoa no terminal, o Drizzle pergunta direto a ela. Sem terminal
// (um agente rodando o comando), a saída é lida para saber se algo foi aplicado.
const isInteractive = Boolean(process.stdin.isTTY && process.stdout.isTTY);
const result = spawnSync(
  process.execPath,
  ['node_modules/drizzle-kit/bin.cjs', 'push', ...extraArgs],
  {
    stdio: isInteractive ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    encoding: 'utf8',
    env: {
      ...process.env,
      APP_ENV: isProduction ? 'production' : 'development',
    },
  },
);

const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
if (!isInteractive) {
  process.stdout.write(output);
}

const fail = (message) => {
  console.error(`\nNada foi alterado ${place}. ${message}`);
  process.exit(1);
};

if (result.status !== 0) {
  fail('Leia a mensagem acima antes de tentar de novo.');
}

if (!isInteractive) {
  if (/data-loss/i.test(output)) {
    fail(
      `Esta mudança apaga dados. Explique à pessoa o que será apagado e, só com o sim dela, rode: ${command} -- --force`,
    );
  }
  if (/require a TTY/i.test(output)) {
    fail(
      'O Drizzle precisa de uma escolha, em geral porque uma tabela ou coluna saiu e outra entrou na mesma mudança. Aplique em duas etapas: primeiro só o que foi criado, depois o que foi removido.',
    );
  }
  if (!/Changes applied|No changes detected/.test(output)) {
    fail('O Drizzle não confirmou a mudança. Leia a mensagem acima.');
  }
}

console.log(`Tabelas em dia ${place}.`);
