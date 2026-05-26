import classes from "./stats-grid.module.css";
import DashboardStatCard from "./stat-card";
import type { DashboardStatsResponse } from "../types/home.api.types";

type DashboardStatsGridProps = {
    stats: DashboardStatsResponse;
};


const DashboardStatsGrid = (
    { stats }: DashboardStatsGridProps) => {


    const items = [
        {
            title: "إجمالي المستخدمين",
            value: String(stats?.totalUsers),
            change: "Live",
            positive: true,
        },
        {
            title: "إجمالي المتاجر",
            value: String(stats?.totalStores),
            change: "Live",
            positive: true,
        },
        {
            title: "إجمالي الإعلانات",
            value: String(stats?.totalListings),
            change: "Live",
            positive: true,
        },
        {
            title: "طلبات المتاجر المعلقة",
            value: String(stats?.pendingStoreApplications),
            change: "Pending",
            positive: false,
        },
    ];


    return (<section className={classes.statsGrid}>
        {
            items.map((item) => (
                <DashboardStatCard key={item.title} item={item} />))
        }
    </section>);
};
export default DashboardStatsGrid;