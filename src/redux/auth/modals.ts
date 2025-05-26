export interface AuthState {
  isAuthenticated: boolean;
  user: { id: string; email: string; token: string } | null;
  loading: boolean;
  error: string | null;
}
