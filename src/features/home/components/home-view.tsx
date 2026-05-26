import DashboardHeroSection from "./hero-section";
import DashboardStatsGrid from "./stats-grid";
import DashboardChartsSection from "./charts-section";
import DashboardSecondarySection from "./secondary-section";
import DashboardBottomSection from "./bottom-section";
import { useDashboardHome } from "../hooks/useDashboardHome";
import Error from "../../../components/error/error";
import HomeSkeleton from "../ui/home-skeleton";
import EmptyState from "../../../components/shared/empty-state";
import PageViewCard from "../../../components/shared/page-view-card";

const DashboardHomeView = () => {

    const {
        data,
        mainPageError,
        mainPageLoading,
        refetch
    } = useDashboardHome();


    if (mainPageLoading) {

        return <HomeSkeleton />

    }


    if (mainPageError) {

        return (
            <Error errorMessage={mainPageError} refetch={refetch} />
        );

    };

    if (!data) {
        return <EmptyState
            title="حدث شي خاطئ"
            description="لايوجد بيانات." />;
    }


    return (
        <PageViewCard>

            <DashboardHeroSection />

            <DashboardStatsGrid
                stats={data.stats} />

            <DashboardChartsSection
                monthlyPerformance={data.monthlyPerformance}
                listingsStatus={data.listingsStatus} />

            <DashboardSecondarySection
                weeklyStoreApplications={data.weeklyStoreApplications}
                attention={data.attention} />

            <DashboardBottomSection
                recentActivity={data.recentActivity} />

        </PageViewCard>
    );
};
export default DashboardHomeView;