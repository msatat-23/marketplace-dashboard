import { Routes, Route } from "react-router";
import PrivateRoute from "./privateRoute";
import AuthLayout from "../layouts/auth-layout";
import Login from "../../pages/auth/login";
import { ROUTES } from "../constants/routesPaths";
import Home from "../../pages/dashboard/home";
import ForgotPassword from "../../pages/auth/forgot-password";
import EnterCode from "../../pages/auth/enter-code";


export default function AppRoutes() {


    return (
        <Routes>
            <Route element={<AuthLayout />}>
                <Route path={ROUTES.LOGIN} element={<Login />} />
                <Route path={ROUTES.FORGOTPASSWORD} element={<ForgotPassword />} />
                <Route path={ROUTES.ENTERCODE} element={<EnterCode />} />
            </Route>
            <Route element={<PrivateRoute />}>
                <Route path={ROUTES.HOME} element={<Home />} />
            </Route>
        </Routes>
    )
};