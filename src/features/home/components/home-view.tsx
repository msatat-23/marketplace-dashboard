import classes from "./home-view.module.css";
import DashboardHeroSection from "./hero-section";
import DashboardStatsGrid from "./stats-grid";
import DashboardChartsSection from "./charts-section";
import DashboardSecondarySection from "./secondary-section";
import DashboardBottomSection from "./bottom-section";
import { useDashboardHome } from "../hooks/useDashboardHome";

export default function DashboardHomeView() {

    const { data, mainPageError, mainPageLoading, refetch } =
        useDashboardHome();

    console.log(data);

    if (!mainPageLoading && mainPageError) {

        return (
            <section className={classes.stateWrapper}>
                <div className={classes.stateCard}>
                    <div className={classes.stateIcon}>!</div>
                    <h2 className={classes.stateTitle}>تعذر تحميل الصفحة الرئيسية</h2>
                    <p className={classes.stateText}>
                        {mainPageError || "حدث خطأ أثناء تحميل الصفحة"}
                    </p>
                    <button
                        type="button"
                        className={classes.retryButton}
                        onClick={() => void refetch()}
                    >
                        إعادة المحاولة
                    </button>
                </div>
            </section>
        );

    };

    return (
        <section className={classes.homePage}>
            <DashboardHeroSection />
            <DashboardStatsGrid stats={data?.stats} />
            <DashboardChartsSection
                monthlyPerformance={data?.monthlyPerformance}
                listingsStatus={data?.listingsStatus} />
            <DashboardSecondarySection
                weeklyStoreApplications={data?.weeklyStoreApplications}
                attention={data?.attention} />
            <DashboardBottomSection recentActivity={data?.recentActivity} />
        </section>
    );
}