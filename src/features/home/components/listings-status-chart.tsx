import classes from "./listings-status-chart.module.css";
import DashboardSectionCard from "./section-card";
import { listingsStatusData } from "../data/home.data";
import DashboardCustomTooltip from "./custom-tooltip";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

export default function DashboardListingsStatusChart() {
    return (
        <DashboardSectionCard
            title="حالة الإعلانات"
            subtitle="توزيع الإعلانات حسب الحالة الحالية" >
            <div className={classes.pieWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={listingsStatusData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={60}
                            outerRadius={95}
                            paddingAngle={4}
                        >
                            {listingsStatusData.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip content={<DashboardCustomTooltip />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className={classes.legend}>
                {listingsStatusData.map((item) => (
                    <div key={item.name} className={classes.legendItem}>
                        <span
                            className={classes.legendDot}
                            style={{ backgroundColor: item.color }}
                        />
                        <span className={classes.legendText}>{item.name}</span>
                        <span className={classes.legendValue}>{item.value}%</span>
                    </div>
                ))}
            </div>
        </DashboardSectionCard>
    );
}