import classes from "./listings-status-chart.module.css";
import DashboardSectionCard from "./section-card";
import DashboardCustomTooltip from "./custom-tooltip";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import type { DashboardListingsStatusResponse } from "../types/home.api.types";

type DashboardListingsStatusChartProps = {
    listingsStatus?: DashboardListingsStatusResponse[];
};

const COLORS = ["#38bdf8", "#f59e0b", "#dc2626", "#16a34a"];

const DashboardListingsStatusChart = (
    { listingsStatus }: DashboardListingsStatusChartProps) => {
    return (
        <DashboardSectionCard
            title="حالة الإعلانات"
            subtitle="توزيع الإعلانات حسب الحالة الحالية" >
            <div className={classes.pieWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={listingsStatus}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={60}
                            outerRadius={95}
                            paddingAngle={4} >
                            {
                                listingsStatus &&
                                listingsStatus.map((entry, index) => (
                                    <Cell key={entry.name}
                                        fill={COLORS[index % COLORS.length]} />))
                            }
                        </Pie>
                        <Tooltip content={<DashboardCustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className={classes.legend}>
                {
                    listingsStatus &&
                    listingsStatus.map((item, index) => (
                        <div key={item.name} className={classes.legendItem}>
                            <span
                                className={classes.legendDot}
                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <span className={classes.legendText}>{item.name}</span>
                            <span className={classes.legendValue}>{item.value}%</span>
                        </div>))
                }
            </div>
        </DashboardSectionCard>
    );
};
export default DashboardListingsStatusChart;