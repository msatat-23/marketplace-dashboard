import { useState } from "react";
import { AuthContext } from "./auth-context";
import type { ReactNode } from "react";
import type { LoginParams, ReturnedUserAfterLoginType } from "../../types/authTypes";
import { LOCAL_STORAGE_KEYS } from "../../constants/localStorageKeys";
import { logoutRequest } from "../../../features/auth/api/auth.api";
import { useNavigate } from "react-router";
import { ROUTES } from "../../constants/routesPaths";



interface AuthProviderProps {
    children: ReactNode;
}

const loadFromLocalStorage = <T,>(key: string): T | null => {

    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;

};

const saveToLocalStorage = (
    key: string,
    value: string | ReturnedUserAfterLoginType) => {

    localStorage.setItem(key, JSON.stringify(value));

};

const removeFromLocalStorage = (key: string) => {

    localStorage.removeItem(key);

};


export default function AuthContextProvider({ children }: AuthProviderProps) {

    const [token, setToken] = useState<string | null>(() =>
        loadFromLocalStorage(LOCAL_STORAGE_KEYS.TOKEN));

    const [refreshToken, setRefreshToken] = useState<string | null>(() =>
        loadFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN));

    const [user, setUser] = useState<ReturnedUserAfterLoginType | null>(() =>
        loadFromLocalStorage(LOCAL_STORAGE_KEYS.USER));

    const [loading, setLoading] = useState<boolean>(false);

    const navigate = useNavigate();


    const clearAuth = () => {

        removeFromLocalStorage(LOCAL_STORAGE_KEYS.TOKEN);
        removeFromLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN);
        removeFromLocalStorage(LOCAL_STORAGE_KEYS.USER);

        setToken(null);
        setRefreshToken(null);
        setUser(null);

    };

    const login = ({ token, refreshToken, user }: LoginParams): void => {

        saveToLocalStorage(LOCAL_STORAGE_KEYS.TOKEN, token);
        saveToLocalStorage(LOCAL_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
        saveToLocalStorage(LOCAL_STORAGE_KEYS.USER, user);

        setToken(token);
        setRefreshToken(refreshToken);
        setUser(user);

    };

    const logout = async () => {


        try {

            setLoading(true);

            if (refreshToken) {
                const result = await logoutRequest({
                    refreshToken
                });
                console.log(result);
            }

        } catch (error) {
            console.log(error);
        } finally {
            clearAuth();
            setLoading(false);
            navigate(ROUTES.LOGIN);
        }

    };

    return (
        <AuthContext.Provider value={{
            token,
            refreshToken,
            user,
            login,
            logout,
            loading
        }}>
            {children}
        </AuthContext.Provider>
    );
}