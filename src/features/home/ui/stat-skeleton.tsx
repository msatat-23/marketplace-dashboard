import Skeleton from "../../../components/ui/skeleton";
import classes from "./stat-skeleton.module.css";


const StatSkeletonContainer = () => {


    return <article className={classes.statCard}>
        <div className={classes.statTop}>
            <Skeleton
                width="120px"
                height="20px"
                radius="4px"
            />
            <Skeleton
                width="60px"
                height="25px"
                radius="999px"
            />
        </div>
        <div className={classes.statValue}>
            <Skeleton
                width="90px"
                height="30px"
                radius="4px"
            />
        </div>
        <div className={classes.statHint}>
            <Skeleton
                width="100px"
                height="10px"
                radius="4px"
            />
        </div>
    </article>

};
export default StatSkeletonContainer;