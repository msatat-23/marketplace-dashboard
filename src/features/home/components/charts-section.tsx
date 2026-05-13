import classes from "./charts-section.module.css";
import DashboardPerformanceChart from "./performance-chart";
import DashboardListingsStatusChart from "./listings-status-chart";

export default function DashboardChartsSection() {
    return (
        <section className={classes.mainGrid}>
            <DashboardPerformanceChart />
            <DashboardListingsStatusChart />
        </section>
    );
}