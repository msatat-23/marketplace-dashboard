import { Navigate, Outlet } from "react-router";
import { isAuthenticated } from "../guards/authGuard";
import { ROUTES } from "../constants/routesPaths";




export default function PrivateRoute() {



    return isAuthenticated() ? <Outlet /> : <Navigate to={ROUTES.LOGIN} />
};