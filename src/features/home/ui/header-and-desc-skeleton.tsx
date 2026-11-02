import Skeleton from "../../../components/ui/skeleton";
import classes from "./header-and-desc-skeleton.module.css";



const HeaderAndDescSkeleton = () => {

    return <div className={classes.container}>
        <Skeleton
            width="200px"
            height="40px"
            radius="4px"
        />
        <Skeleton
            width="300px"
            height="30px"
            radius="4px"
        />
    </div>
};
export default HeaderAndDescSkeleton;