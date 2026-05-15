import classes from "./secondary-section.module.css";
import DashboardApplicationsChart from "./applications-chart";
import DashboardPendingList from "./pending-list";
import { useAppStore } from "../../../app/contexts/app-context/useAppStore";
import DashboardSectionCardSkeleton from "../ui/dashboard-section-card-skeleton";
import type { DashboardAttentionResponse, DashboardWeeklyStoreApplicationsResponse } from "../types/home.api.types";

type DashboardSecondarySectionType = {
    weeklyStoreApplications?: DashboardWeeklyStoreApplicationsResponse[];
    attention?: DashboardAttentionResponse;
};

export default function DashboardSecondarySection(
    {
        weeklyStoreApplications,
        attention
    }: DashboardSecondarySectionType) {

    const { mainPageLoading, mainPageError } = useAppStore();

    if (mainPageLoading)
        return (
            <section className={classes.secondaryGrid}>
                <DashboardSectionCardSkeleton />
                <DashboardSectionCardSkeleton />
            </section>);


    if (mainPageError)
        return null;


    if (!weeklyStoreApplications || !attention)
        return null;


    return (
        <section className={classes.secondaryGrid}>
            <DashboardApplicationsChart weeklyStoreApplications={weeklyStoreApplications} />
            <DashboardPendingList attention={attention} />
        </section>
    );
}