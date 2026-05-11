import classes from "./main-layout.module.css";
import { Outlet } from "react-router";




export default function MainLayout() {


    return <div className={classes.mainLayout}>
        <Outlet />
    </div>
};