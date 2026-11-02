import classes from "./logout.module.css";
import { useAuthStore } from "../../app/contexts/auth-context/useAuthStore";



export default function LogoutBtn() {

    const { logout, loading } = useAuthStore();

    return <div >
        <button className={classes.btn} onClick={logout}>
            {loading ? "جاري تسجيل الخروج" : "تسجيل الخروج"}
        </button>
    </div>
};