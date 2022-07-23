import create from "zustand";
import { pesertaAuth } from "../../services/peserta/auth.service";

const useAuth = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  setUser: (user) => set((state) => ({ ...state, user })),
  setIsAuthenticated: (isAuthenticated) =>
    set((state) => ({ ...state, isAuthenticated })),
  setIsLoading: (isLoading) => set((state) => ({ ...state, isLoading })),
}));

export default useAuth;
