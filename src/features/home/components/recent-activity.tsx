import classes from "./recent-activity.module.css";
import DashboardSectionCard from "./section-card";
import type { DashboardRecentActivityResponse }
    from "../types/home.api.types";

type DashboardRecentActivityProps = {
    recentActivity?: DashboardRecentActivityResponse[];
}

const DashboardRecentActivity = (
    { recentActivity }: DashboardRecentActivityProps
) => {


    return (
        <DashboardSectionCard
            title="آخر النشاطات"
            subtitle="متابعة آخر الأحداث داخل المنصة" >

            <div className={classes.activityList}>

                {
                    recentActivity &&
                    recentActivity.map((activity) => (

                        <div key={activity.title} className={classes.activityItem}>

                            <span className={`${classes.activityDot} ${classes[activity.type]}`} />

                            <div className={classes.activityContent}>
                                <h4 className={classes.activityTitle}>
                                    {activity.title}
                                </h4>
                                <p className={classes.activityDescription}>
                                    {activity.description}
                                </p>
                            </div>

                            <span className={classes.activityTime}>
                                {activity.time}
                            </span>

                        </div>))
                }

            </div>

        </DashboardSectionCard>
    );
};
export default DashboardRecentActivity;