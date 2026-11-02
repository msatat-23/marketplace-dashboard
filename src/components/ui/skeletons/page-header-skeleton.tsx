import Skeleton from "../skeleton";
import classes from "./page-header-skeleton.module.css";





const PageHeaderSkeleton = () => {


    return (
        <section className={classes.header}>
            <div>
                <div className={classes.title}>
                    <Skeleton
                        width="200px"
                        height="40px"
                        radius="4px"
                    />
                </div>
                <div className={classes.subtitle}>
                    <Skeleton
                        width="220px"
                        height="30px"
                        radius="4px"
                    />
                </div>
            </div>

            <div className={classes.actions}>

                <span className={classes.countBadge}>
                    <Skeleton
                        width="150px"
                        height="30px"
                        radius="12px"
                    />
                </span>

                <div className={classes.refreshButton}   >
                    <Skeleton
                        width="100px"
                        height="36px"
                        radius="12px"
                    />
                </div>

            </div>
        </section>
    );
};

export default PageHeaderSkeleton
