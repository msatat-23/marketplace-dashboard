import { Routes, Route } from "react-router";
import PrivateRoute from "./privateRoute";
import AuthLayout from "../layouts/auth-layout";
import { ROUTES } from "../constants/routesPaths";
import Login from "../../pages/auth/login";
import Home from "../../pages/home/home";
import ForgotPassword from "../../pages/auth/forgot-password";
import VerifyCode from "../../pages/auth/verify-code";
import ResetPassword from "../../pages/auth/reset-password";
import MainLayout from "../layouts/main-layout";
import Users from "../../pages/users/users";
import StoreApplications from "../../pages/store-applications/store-applications";
import Stores from "../../pages/stores/stores";
import Categories from "../../pages/categories/categories";
import Listings from "../../pages/listings/listings";
import CategoryAttributes from "../../pages/category-attributes/category-attributes";
import CategoryAttributeOptions from "../../pages/category-attribute-options/category-attribute-options";
import UserDetails from "../../pages/user-details/user-details";
import StoreDetails from "../../pages/store-details/store-details";
import StoreApplicationDetails from "../../pages/store-application-details/store-application-details";
import ListingDetails from "../../pages/listing-details/listing-details";
import AddAdminPage from "../../pages/admins/add-admin";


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
                    <Route path={ROUTES.USERS} element={<Users />} />
                    <Route path={ROUTES.USER} element={<UserDetails />} />
                    <Route path={ROUTES.STOREAPPLICATIONS} element={<StoreApplications />} />
                    <Route path={ROUTES.STOREAPPLICATIONDETAILS} element={<StoreApplicationDetails />} />
                    <Route path={ROUTES.STORES} element={<Stores />} />
                    <Route path={ROUTES.STOREDETAILS} element={<StoreDetails />} />
                    <Route path={ROUTES.CATEGORIES} element={<Categories />} />
                    <Route path={ROUTES.CATEGORYATTRIBUTES} element={<CategoryAttributes />} />
                    <Route path={ROUTES.CATEGORYATTRIBUTEOPTIONS} element={<CategoryAttributeOptions />} />
                    <Route path={ROUTES.LISTINGS} element={<Listings />} />
                    <Route path={ROUTES.LISTINGDETAILS} element={<ListingDetails />} />
                    <Route path={ROUTES.ADDADMIN} element={<AddAdminPage />} />
                </Route>
            </Route>
        </Routes>
    )
};