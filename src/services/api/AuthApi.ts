import { supabase } from '@/lib/supabaseClient';

export const AuthApi = {
  async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);

    if (data.session?.access_token) {
      localStorage.setItem('supabase_access_token', data.session.access_token);
    }

    return data.user;
  },

  async signup(name: string, email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });
    if (error) throw new Error(error.message);

    if (data.session?.access_token) {
      localStorage.setItem('supabase_access_token', data.session.access_token);
    }

    return data.user;
  },

  async logout() {
    await supabase.auth.signOut();
    localStorage.removeItem('supabase_access_token');
  },

  async getCurrentUser() {
    const { data } = await supabase.auth.getUser();
    return data.user;
  },
};