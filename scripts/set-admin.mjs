// Dá o papel de administrador a uma conta. Serve para recuperar o acesso
// quando ninguém mais consegue entrar em Configurações > Usuários.
// Uso: npm run admin -- voce@exemplo.com
import { createClient } from '@supabase/supabase-js';

const adminRole = 'admin';
const pageSize = 200;
const maxPages = 50;

const email = process.argv[2]?.trim().toLowerCase();
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

const stop = (message) => {
  console.error(message);
  process.exit(1);
};

if (!email) {
  stop('Informe o e-mail da conta: npm run admin -- voce@exemplo.com');
}
if (!url || !secretKey) {
  stop('Preencha as variáveis de login do Supabase em .env.local antes.');
}

const admin = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
}).auth.admin;

const findUser = async () => {
  for (let page = 1; page <= maxPages; page += 1) {
    const { data, error } = await admin.listUsers({ page, perPage: pageSize });
    if (error) {
      stop('Não foi possível ler as contas. Confira as chaves do Supabase.');
    }
    const found = data.users.find((user) => user.email?.toLowerCase() === email);
    if (found || data.users.length < pageSize) {
      return found;
    }
  }
  return undefined;
};

const target = await findUser();
if (!target) {
  stop(`Não existe conta com o e-mail ${email}. Crie a conta em /criar-conta primeiro.`);
}

const { error } = await admin.updateUserById(target.id, {
  app_metadata: { role: adminRole },
  ban_duration: 'none',
});
if (error) {
  stop('Não foi possível atualizar a conta. Tente de novo.');
}

console.log(`Pronto: ${email} agora é uma conta administradora e está ativa.`);
console.log('A mudança aparece no sistema em até um minuto.');
