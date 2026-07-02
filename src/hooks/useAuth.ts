import { useAuthContext } from '@/context/AuthContext';
import { AuthApi } from '@/services/api/AuthApi';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { user, isLoading } = useAuthContext();
  const router = useRouter();

  const logout = async () => {
    await AuthApi.logout();
    router.push('/login');
  };

  return {
    user,
    isLoading,
    isLoggedIn: !!user,
    logout,
  };
}