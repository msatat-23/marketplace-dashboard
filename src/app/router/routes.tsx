import { Routes, Route } from "react-router";
import PrivateRoute from "./privateRoute";
import AuthLayout from "../layouts/auth-layout";
import Login from "../../pages/auth/login";
import { ROUTES } from "../constants/routesPaths";
import Home from "../../pages/dashboard/home";
import ForgotPassword from "../../pages/auth/forgot-password";
import VerifyCode from "../../pages/auth/verify-code";
import ResetPassword from "../../pages/auth/reset-password";
import MainLayout from "../layouts/main-layout";


export default function AppRoutes() {


    return (
        <Routes>
            <Route element={<AuthLayout />}>
                <Route path={ROUTES.LOGIN} element={<Login />} />
                <Route path={ROUTES.FORGOTPASSWORD} element={<ForgotPassword />} />
                <Route path={ROUTES.VERIFYCODE} element={<VerifyCode />} />
                <Route path={ROUTES.RESETPASSWORD} element={<ResetPassword />} />
            </Route>
            <Route element={<PrivateRoute />}>
                <Route element={<MainLayout />}>
                    <Route path={ROUTES.HOME} element={<Home />} />
                </Route>
            </Route>
        </Routes>
    )
};