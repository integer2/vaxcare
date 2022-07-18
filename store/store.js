import create from "zustand";

const useStore = create((set) => ({
  user: null,
  isAuth: false,
  schedules: [],

  setUser: (user) => set((state) => ({ ...state, user })),
  setIsAuth: (isAuth) => set((state) => ({ ...state, isAuth })),
  setSchedules: (schedules) => set((state) => ({ ...state, schedules })),
}));
