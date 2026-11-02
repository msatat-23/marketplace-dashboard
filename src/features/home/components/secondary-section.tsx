import classes from "./secondary-section.module.css";
import DashboardApplicationsChart from "./applications-chart";
import DashboardPendingList from "./pending-list";
import type { DashboardAttentionResponse, DashboardWeeklyStoreApplicationsResponse } from "../types/home.api.types";

type DashboardSecondarySectionType = {
    weeklyStoreApplications?: DashboardWeeklyStoreApplicationsResponse[];
    attention?: DashboardAttentionResponse;
};

const DashboardSecondarySection = (
    {
        weeklyStoreApplications,
        attention
    }: DashboardSecondarySectionType) => {



    return (
        <section className={classes.secondaryGrid}>

            <DashboardApplicationsChart weeklyStoreApplications={weeklyStoreApplications} />
            <DashboardPendingList attention={attention} />

        </section>
    );
};
export default DashboardSecondarySection;