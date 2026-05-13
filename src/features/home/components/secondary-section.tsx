import classes from "./secondary-section.module.css";
import DashboardApplicationsChart from "./applications-chart";
import DashboardPendingList from "./pending-list";

export default function DashboardSecondarySection() {
    return (
        <section className={classes.secondaryGrid}>
            <DashboardApplicationsChart />
            <DashboardPendingList />
        </section>
    );
}