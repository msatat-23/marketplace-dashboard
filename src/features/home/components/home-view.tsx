import classes from "./home-view.module.css";
import DashboardHeroSection from "./hero-section";
import DashboardStatsGrid from "./stats-grid";
import DashboardChartsSection from "./charts-section";
import DashboardSecondarySection from "./secondary-section";
import DashboardBottomSection from "./bottom-section";
import { useDashboardHome } from "../hooks/useDashboardHome";
import Error from "../../../components/error/error";

export default function DashboardHomeView() {

    const { data, mainPageError, mainPageLoading, refetch } =
        useDashboardHome();

    console.log(data);

    if (!mainPageLoading && mainPageError) {

        return (
            <Error mainPageError={mainPageError} refetch={refetch} />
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