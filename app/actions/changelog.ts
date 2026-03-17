'use server';

import { createAction } from 'next-supa-utils/server';
import { revalidatePath } from 'next/cache';

export const addChangelog = createAction(async (supabase, formData: FormData) => {
  const title = formData.get('title') as string;
  const version = formData.get('version') as string;
  const content = formData.get('content') as string;

  const { error } = await supabase
    .from('changelogs')
    .insert([{ title, version, content }]);

  if (error) throw error;

  revalidatePath('/changelog');
  return { success: true };
});
