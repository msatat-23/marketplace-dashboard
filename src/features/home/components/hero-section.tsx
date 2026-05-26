import classes from "./hero-section.module.css";
import { quickActions } from "../data/home.data";
import { useNavigate } from "react-router";


const DashboardHeroSection = () => {

    const navigate = useNavigate();


    return (
        <section className={classes.heroSection}>
            <div className={classes.heroContent}>
                <div>
                    <h1 className={classes.heroTitle}>
                        مرحبًا بك في لوحة التحكم
                    </h1>
                    <p className={classes.heroSubtitle}>
                        هذه نظرة عامة على أداء المنصة، النشاط الأخير، والعناصر التي تحتاج
                        إلى متابعة سريعة.
                    </p>
                </div>

                <div className={classes.heroActions}>
                    {
                        quickActions.map((action) => (
                            <button key={action.title}
                                className={classes.actionButton}
                                onClick={() => navigate(action.link)}>
                                {action.title}
                            </button>))
                    }
                </div>
            </div>
        </section>
    );
};
export default DashboardHeroSection;