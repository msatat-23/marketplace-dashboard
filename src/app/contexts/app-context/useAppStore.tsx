import { useContext } from "react";
import { AppContext } from "./app-context";



export const useAppStore = () => {

    const ctx = useContext(AppContext);

    if (!ctx) {
        throw new Error("usePasswordResetStore must be used within App Context Provider");
    }

    return ctx;
};