import classes from "./stats-grid.module.css";
import { stats } from "../data/home.data";
import DashboardStatCard from "./stat-card";

export default function DashboardStatsGrid() {

    return (<section className={classes.statsGrid}>
        {
            stats.map((item) => (
                <DashboardStatCard key={item.title} item={item} />))
        }
    </section>);
};