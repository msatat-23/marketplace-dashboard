import { useContext } from "react";
import { AuthContext } from "./auth-context";
export const useAuthStore = () => {

    const ctx = useContext(AuthContext);

    if (!ctx) {
        throw new Error("useAuthStore must be used within AuthContextProvider");
    }

    return ctx;
};