function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('supabase_access_token');
}

export function withAuthRequired<Args extends unknown[], Return>(
  fn: (...args: Args) => Promise<Return>
): (...args: Args) => Promise<Return> {
  return async (...args: Args): Promise<Return> => {
    const token = getToken();
    if (!token) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw new Error('Authentication required.');
    }
    return fn(...args);
  };
}