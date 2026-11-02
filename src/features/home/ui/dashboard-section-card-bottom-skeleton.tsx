import classes from "./dashboard-section-card-bottom-skeleton.module.css";
import Skeleton from "../../../components/ui/skeleton";
import ListItemSkeleton from "./list-item-skeleton";





const DashboardSectionCardBottomSkeleton = () => {

    const itemsNum = Array.from({ length: 4 }, (_, index) => index);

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

            <div className={classes.list}>
                {
                    itemsNum.map(item =>
                        <ListItemSkeleton key={item} />)
                }
            </div>
        </article>
    )
}

export default DashboardSectionCardBottomSkeleton;
