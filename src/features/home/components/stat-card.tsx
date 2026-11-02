import classes from "./stat-card.module.css";
import type { StatItem } from "../types/home.types";

type DashboardStatCardProps = {
    item: StatItem;
};

const DashboardStatCard = ({
    item,
}: DashboardStatCardProps) => {


    return (
        <article className={classes.statCard}>

            <div className={classes.statTop}>

                <span className={classes.statTitle}>
                    {item.title}
                </span>
                <span className={`${classes.statBadge} ${item.positive ? classes.positive : classes.negative}`}>
                    {item.change}
                </span>

            </div>

            <h2 className={classes.statValue}>
                {item.value}
            </h2>
            <p className={classes.statHint}>
                مقارنة بآخر 30 يوم
            </p>

        </article>
    );
};
export default DashboardStatCard;