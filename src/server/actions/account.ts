'use server';

import { revalidatePath } from 'next/cache';

import { platformHome } from '@/config/navigation';
import { accountNameSchema, changePasswordSchema } from '@/lib/auth';
import { failed, succeeded } from '@/lib/result';
import { accountAction } from '@/server/account-action';
import { getSessionClient } from '@/server/supabase';

export const updateAccountName = accountAction(
  accountNameSchema,
  async ({ name }) => {
    const supabase = await getSessionClient();
    const { error } = await supabase.auth.updateUser({ data: { name } });
    if (error) {
      return failed('Não foi possível salvar o nome. Tente novamente.');
    }
    // Renova a sessão para o nome novo aparecer no menu na hora.
    await supabase.auth.refreshSession();
    revalidatePath(platformHome, 'layout');
    return succeeded('Nome atualizado.');
  },
);

export const changePassword = accountAction(
  changePasswordSchema,
  async ({ currentPassword, password }, { email }) => {
    const supabase = await getSessionClient();
    const check = await supabase.auth.signInWithPassword({
      email,
      password: currentPassword,
    });
    if (check.error) {
      return failed('A senha atual não confere.');
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      return failed(
        error.code === 'same_password'
          ? 'A senha nova precisa ser diferente da atual.'
          : 'Não foi possível trocar a senha. Escolha outra e tente de novo.',
      );
    }
    return succeeded('Senha trocada.');
  },
);
