import { useMemo } from "react";
import classes from "./dashboard-navbar.module.css";
import { MenuIcon } from "../icons/menu-icon";
import { useAuthStore } from "../../app/contexts/auth-context/useAuthStore";
import type { DashboardNavbarProps } from "../../app/types/propsTypes";
import SearchContainer from "./searchContainer";
import Backdrop from "../ui/backdrop";






export default function DashboardNavbar({
    onOpenSidebar,
    searchOpen,
    toggleSearch,
}: DashboardNavbarProps) {

    const { user } = useAuthStore();

    const displayName = user?.fullName || "Admin User";

    const role = user?.role || "ADMIN";

    const avatarLetters = useMemo(() => {

        const parts = displayName.trim().split(" ").filter(Boolean);

        if (parts.length === 1) return parts[0][0]?.toUpperCase() || "A";

        return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();

    }, [displayName]);


    return (<>
        <header className={classes.navbar}>

            <div className={classes.rightSection}>

                <button
                    type="button"
                    className={classes.menuButton}
                    onClick={onOpenSidebar}
                    aria-label="فتح القائمة">
                    <MenuIcon />
                </button>

                <div className={classes.pageTitleWrapper}>
                    <h1 className={classes.pageTitle}>
                        لوحة التحكم
                    </h1>
                    <p className={classes.pageSubtitle}>
                        إدارة المنصة ومتابعة النشاط
                    </p>
                </div>

            </div>

            <div className={classes.leftSection}>

                <div className={classes.searchWrapper}>
                    <button
                        type="button"
                        className={classes.searchToggle}
                        onClick={toggleSearch}
                        aria-label="فتح البحث">
                        <span className={classes.searchIcon}>⌕</span>
                    </button>

                </div>

                <div className={classes.adminInfo}>
                    <div className={classes.avatar}>{avatarLetters}</div>

                    <div className={classes.adminText}>
                        <p className={classes.adminName}>{displayName}</p>
                        <span className={classes.adminRole}>{role}</span>
                    </div>
                </div>
            </div>
        </header>
        {
            searchOpen &&
            <Backdrop zindexClass="overlay" onClick={toggleSearch}>
                <SearchContainer searchOpen={searchOpen} />
            </Backdrop>
        }
    </>
    );
}