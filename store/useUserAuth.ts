import { create } from 'zustand';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User) => void;
    logout: () => void;
}

export const useUserAuth = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    login: (user) =>
        set({
            user,
            isAuthenticated: true,
        }),
    logout: () =>
        set({
            user: null,
            isAuthenticated: false,
        }),
}));