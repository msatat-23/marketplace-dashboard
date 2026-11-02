import Skeleton from "../../../components/ui/skeleton";
import classes from "./list-item-skeleton.module.css";




const ListItemSkeleton = () => {

    return <div className={classes.listItem}>

        <span className={classes.activityDot} >
            <Skeleton
                width="12px"
                height="12px"
                radius="50%"
            />
        </span>

        <div className={classes.activityContent}>
            <h4 className={classes.activityTitle}>
                <Skeleton
                    width="300px"
                    height="15px"
                    radius="4px"
                />
            </h4>
            <p className={classes.activityDescription}>
                <Skeleton
                    width="350px"
                    height="10px"
                    radius="4px"
                />
            </p>
        </div>

        <span className={classes.activityTime}>
            <Skeleton
                width="150px"
                height="10px"
                radius="4px"
            />
        </span>

    </div>
};
export default ListItemSkeleton;