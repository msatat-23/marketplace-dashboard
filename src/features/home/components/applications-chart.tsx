import classes from "./applications-chart.module.css";
import DashboardSectionCard from "./section-card";
import DashboardCustomTooltip from "./custom-tooltip";
import {
    ResponsiveContainer,
    BarChart,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Bar,
} from "recharts";
import type { DashboardWeeklyStoreApplicationsResponse } from "../types/home.api.types";

type DashboardApplicationsChartType = {
    weeklyStoreApplications?: DashboardWeeklyStoreApplicationsResponse[]
};

const DashboardApplicationsChart = (
    { weeklyStoreApplications }: DashboardApplicationsChartType) => {



    return (
        <DashboardSectionCard
            title="طلبات المتاجر هذا الأسبوع"
            subtitle="عدد الطلبات المرسلة خلال الأسبوع الحالي"  >

            <div className={classes.barWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyStoreApplications}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e8eef5" />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip content={<DashboardCustomTooltip />} />
                        <Bar
                            dataKey="value"
                            fill="#007abd"
                            radius={[8, 8, 0, 0]}
                            barSize={34}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </DashboardSectionCard>
    );
};
export default DashboardApplicationsChart;