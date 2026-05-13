import { Outlet } from "react-router";
import classes from "./main-layout.module.css";
import DashboardNavbar from "../../components/dashboard/dashboard-navbar";
import DashboardSidebar from "../../components/dashboard/dashboard-sidebar";
import { useState } from "react";

export default function MainLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);


    
    return (
        <div className={classes.mainLayout}>

            <DashboardSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)} />

            <div className={classes.mainContent}>

                <DashboardNavbar
                    onOpenSidebar={() => setSidebarOpen(true)}
                    searchOpen={searchOpen}
                    toggleSearch={() => setSearchOpen(prev => !prev)}
                />

                <main className={classes.pageContent}>
                    <Outlet />
                </main>

            </div>

            {
                (sidebarOpen || searchOpen) &&
                (<button
                    type="button"
                    className={classes.backdrop}
                    onClick={
                        () => {
                            setSidebarOpen(false);
                            setSearchOpen(false);
                        }
                    }
                />)
            }

        </div>
    );
}