import classes from "./performance-chart.module.css";
import DashboardSectionCard from "./section-card";
import DashboardCustomTooltip from "./custom-tooltip";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import type { DashboardMonthlyPerformanceResponse } from "../types/home.api.types";

type DashboardPerformanceChartProps = {
    monthlyPerformance?: DashboardMonthlyPerformanceResponse[];
};

const DashboardPerformanceChart = (
    { monthlyPerformance }: DashboardPerformanceChartProps) => {




    return (
        <DashboardSectionCard
            title="نمو المستخدمين والإعلانات"
            subtitle="مقارنة شهرية بين نمو المستخدمين والإعلانات"
            className={classes.largeCard} >
            <div className={classes.chartWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyPerformance}>
                        <defs>
                            <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#007abd" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#007abd" stopOpacity={0.02} />
                            </linearGradient>

                            <linearGradient id="listingsGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" stroke="#dbe5ef" />
                        <XAxis dataKey="name" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip content={<DashboardCustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey="users"
                            stroke="#007abd"
                            fill="url(#usersGradient)"
                            strokeWidth={3}
                        />
                        <Area
                            type="monotone"
                            dataKey="listings"
                            stroke="#38bdf8"
                            fill="url(#listingsGradient)"
                            strokeWidth={3}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </DashboardSectionCard>
    );
};
export default DashboardPerformanceChart;