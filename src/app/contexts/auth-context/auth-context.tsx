import { createContext } from "react";
import type { LoginParams, ReturnedUserAfterLoginType } from "../../types/authTypes";


interface AuthContextType {
    token: string | null;
    refreshToken: string | null;
    user: ReturnedUserAfterLoginType | null;
    login: ({ token, refreshToken, user }: LoginParams) => void;
    logout: () => void;
    loading: boolean
}

export const AuthContext =
    createContext<AuthContextType | undefined>(undefined);

