import { useContext } from "react";
import { PasswordResetContext } from "./password-reset-context";



export const usePasswordResetStore = () => {

    const ctx = useContext(PasswordResetContext);

    if (!ctx) {
        throw new Error("usePasswordResetStore must be used within Password Context Provider");
    }

    return ctx;
};