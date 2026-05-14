import Skeleton from "../../../components/ui/skeleton";
import classes from "./dashboard-section-card-skeleton.module.css";




const DashboardSectionCardSkeleton = () => {


    return (
        <article className={classes.card}>
            <div className={classes.cardHeader}>
                <div>
                    <h3 className={classes.cardTitle}>
                        <Skeleton
                            width="200px"
                            height="20px"
                            radius="4px"
                        />
                    </h3>
                    <p className={classes.cardSubtitle}>
                        <Skeleton
                            width="300px"
                            height="15px"
                            radius="4px"
                        />
                    </p>
                </div>
            </div>
            <Skeleton
                width="100%"
                height="400px"
                radius="12px"
            />
        </article>
    )
}

export default DashboardSectionCardSkeleton
