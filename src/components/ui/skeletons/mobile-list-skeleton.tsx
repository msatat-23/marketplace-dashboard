import Skeleton from "../skeleton";
import classes from "./mobile-list-skeleton.module.css";




const MobileListSkeleton = () => {

    const list = Array.from({ length: 3 }, (_, index) => index);
    const items = Array.from({ length: 6 }, (_, index) => index);

    return (
        <section className={classes.list}>
            {
                list.map((_, index) => (

                    <article key={index} className={classes.card}>

                        <div className={classes.top}>

                            <div className={classes.userInfo}>
                                <Skeleton
                                    width="100px"
                                    height="30px"
                                    radius="4px"
                                />
                            </div>

                            <span className={`${classes.badge}`}>
                                <Skeleton
                                    width="70px" />
                            </span>

                        </div>

                        <div className={classes.details}>

                            {
                                items.map((_, index) =>
                                    <div key={index} className={classes.detailItem}>
                                        <Skeleton
                                            width="300px"
                                            height="20px"
                                            radius="4px" />
                                    </div>)
                            }

                        </div>

                        <button className={classes.viewButton}>
                            <Skeleton />
                        </button>

                    </article>
                ))
            }
        </section>
    );
};

export default MobileListSkeleton;
