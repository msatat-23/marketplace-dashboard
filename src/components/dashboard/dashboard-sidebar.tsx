import { NavLink } from "react-router";
import classes from "./dashboard-sidebar.module.css";
import { useAuthStore } from "../../app/contexts/auth-context/useAuthStore";
import type { DashboardSidebarProps } from "../../app/types/propsTypes";
import { SIDEBAR_LINKS } from "../../app/constants/links";
import { ROUTES } from "../../app/constants/routesPaths";



export default function DashboardSidebar({
    isOpen,
    onClose,
}: DashboardSidebarProps) {

    const {
        logout,
        loading,
        user } = useAuthStore();



    const linkClass = ({ isActive }: { isActive: boolean }) => `${classes.navLink} ${isActive ? classes.navLinkActive : ""}`;

    return (
        <div className={classes.sidebarWrapper}>

            <aside className={`${classes.sidebar} ${isOpen ? classes.sidebarOpen : ""}`} >

                <div className={classes.sidebarInner}>

                    <div className={classes.logoWrapper}>

                        <div className={classes.logoBox}>MP</div>
                        <div className={classes.logoText}>
                            <h2 className={classes.logoTitle}>
                                Marketplace
                            </h2>
                            <p className={classes.logoSubtitle}>
                                Admin Dashboard
                            </p>
                        </div>

                    </div>

                    <nav className={classes.nav}>

                        <p className={classes.navSectionTitle}>القائمة</p>

                        <ul className={classes.navList}>
                            {
                                SIDEBAR_LINKS.map((link) => (
                                    <li key={link.path}>
                                        <NavLink
                                            to={link.path}
                                            onClick={onClose}
                                            className={linkClass} >
                                            {link.label}
                                        </NavLink>
                                    </li>))
                            }
                            {
                                user?.role === "SUPERADMIN" &&
                                <NavLink
                                    to={ROUTES.ADDADMIN}
                                    onClick={onClose}
                                    className={linkClass}>
                                    إضافة أدمن
                                </NavLink>
                            }
                        </ul>

                    </nav>

                    <div className={classes.sidebarFooter}>
                        <button
                            type="button"
                            className={classes.logoutButton}
                            onClick={logout}>
                            {
                                loading
                                    ? "جاري تسجيل الخروج..."
                                    : "تسجيل الخروج"
                            }
                        </button>
                    </div>

                </div>

            </aside>

        </div>
    );
}