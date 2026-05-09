import { BrowserRouter } from "react-router";
import AppRoutes from "./routes";
import AuthContextProvider from "../contexts/auth-context/auth-provider";

export default function RouterProvider() {
    return (
        <BrowserRouter>
            <AuthContextProvider>
                <AppRoutes />
            </AuthContextProvider>
        </BrowserRouter>
    );
}