import classes from "./auth-layout.module.css";
import { Outlet } from "react-router";




export default function AuthLayout() {


    return <div className={classes.authLayout}>
        <Outlet />
    </div>

};