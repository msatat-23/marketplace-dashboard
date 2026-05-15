import classes from "./stats-grid.module.css";
import DashboardStatCard from "./stat-card";
import StatSkeletonContainer from "../ui/stat-skeleton";
import { useAppStore } from "../../../app/contexts/app-context/useAppStore";
import type { DashboardStatsResponse } from "../types/home.api.types";

type DashboardStatsGridProps = {
    stats?: DashboardStatsResponse;
};

const statsNum = Array.from({ length: 4 }, (_, index) => index);

export default function DashboardStatsGrid(
    { stats }: DashboardStatsGridProps) {

    const { mainPageLoading, mainPageError } = useAppStore();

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



    if (mainPageLoading)
        return (<section className={classes.statsGrid}>
            {
                statsNum.map((stat) =>
                    <StatSkeletonContainer key={stat} />)
            }
        </section>);


    if (mainPageError)
        return null;


    if (!stats)
        return null;


    return (<section className={classes.statsGrid}>
        {
            items.map((item) => (
                <DashboardStatCard key={item.title} item={item} />))
        }
    </section>);
};