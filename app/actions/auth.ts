'use server';

import { createAction } from 'next-supa-utils/server';

export const loginWithPassword = createAction(async (supabase, formData: FormData) => {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  
  return { success: true };
});
