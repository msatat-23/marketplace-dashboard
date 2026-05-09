import { useAuthStore } from "../../app/contexts/auth-context/useAuthStore";
import classes from "./home.module.css";



export default function Home() {

    const { logout, loading } = useAuthStore();

    return <div >
        <button className={classes.btn} onClick={logout}>
            {loading ? "جاري تسجيل الخروج" : "تسجيل الخروج"}
        </button>
    </div>
};