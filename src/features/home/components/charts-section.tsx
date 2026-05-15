import classes from "./charts-section.module.css";
import DashboardPerformanceChart from "./performance-chart";
import DashboardListingsStatusChart from "./listings-status-chart";
import { useAppStore } from "../../../app/contexts/app-context/useAppStore";
import DashboardSectionCardSkeleton from "../ui/dashboard-section-card-skeleton";
import type { DashboardListingsStatusResponse, DashboardMonthlyPerformanceResponse } from "../types/home.api.types";

type DashboardChartsSectionType = {
    monthlyPerformance?: DashboardMonthlyPerformanceResponse[];
    listingsStatus?: DashboardListingsStatusResponse[];
};


export default function DashboardChartsSection(
    {
        monthlyPerformance,
        listingsStatus
    }: DashboardChartsSectionType) {

    const { mainPageLoading, mainPageError } = useAppStore();



    if (mainPageLoading)
        return (
            <section className={classes.mainGrid}>
                <DashboardSectionCardSkeleton />
                <DashboardSectionCardSkeleton />
            </section>);


    if (mainPageError)
        return null;


    if (!monthlyPerformance || !listingsStatus)
        return null;

    return (
        <section className={classes.mainGrid}>
            <DashboardPerformanceChart monthlyPerformance={monthlyPerformance} />
            <DashboardListingsStatusChart listingsStatus={listingsStatus} />
        </section>
    );
}