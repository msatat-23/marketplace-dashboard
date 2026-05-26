import classes from "./charts-section.module.css";
import DashboardPerformanceChart from "./performance-chart";
import DashboardListingsStatusChart from "./listings-status-chart";
import type {
    DashboardListingsStatusResponse,
    DashboardMonthlyPerformanceResponse
} from "../types/home.api.types";

type DashboardChartsSectionType = {
    monthlyPerformance?: DashboardMonthlyPerformanceResponse[];
    listingsStatus?: DashboardListingsStatusResponse[];
};

const DashboardChartsSection = (
    {
        monthlyPerformance,
        listingsStatus
    }: DashboardChartsSectionType) => {




    return (
        <section className={classes.mainGrid}>

            <DashboardPerformanceChart monthlyPerformance={monthlyPerformance} />
            <DashboardListingsStatusChart listingsStatus={listingsStatus} />

        </section>
    );
};
export default DashboardChartsSection;