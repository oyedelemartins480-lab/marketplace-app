function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('supabase_access_token');
}

export const AuthProxy = {
  isAuthenticated(): boolean {
    return getToken() !== null;
  },

  requireAuth(onFail: () => void): boolean {
    if (!this.isAuthenticated()) {
      onFail();
      return false;
    }
    return true;
  },
};