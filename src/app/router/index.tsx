import { BrowserRouter } from "react-router";
import AppRoutes from "./routes";
import AuthContextProvider from "../contexts/auth-context/auth-provider";
import PasswordResetContextProvider from "../contexts/password-reset-context/password-reset-context-provider";
import AppContextProvider from "../contexts/app-context/app-context-provider";

export default function RouterProvider() {
    return (
        <BrowserRouter>
            <AuthContextProvider>
                <PasswordResetContextProvider>
                    <AppContextProvider>
                        <AppRoutes />
                    </AppContextProvider>
                </PasswordResetContextProvider>
            </AuthContextProvider>
        </BrowserRouter>
    );
};