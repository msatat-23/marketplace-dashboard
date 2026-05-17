import Skeleton from "../skeleton";
import classes from "./search-bar-skeleton.module.css";




const SearchBarSkeleton = () => {


    return (
        <section className={classes.filterBar}>

            <div className={classes.grid}>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.field}>
                    <Skeleton
                        height="45px"
                        radius="8px" />
                </div>

                <div className={classes.actions}>

                    <Skeleton
                        width="130px"
                        height="45px"
                        radius="8px" />

                    <Skeleton
                        width="130px"
                        height="45px"
                        radius="8px" />

                </div>

            </div>

        </section >
    );
};

export default SearchBarSkeleton;
