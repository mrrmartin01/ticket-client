export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: {
    id: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    accessToken: string | null;
  } | null;
}
