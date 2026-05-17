import Skeleton from "../skeleton";
import classes from "./summary-cards-skeleton.module.css";



const SummaryCardsSkeleton = () => {


    const items = Array.from({ length: 4 }, (_, index) => index);

    return <section className={classes.grid}>
        {
            items.map((_, index) => (

                <article key={index} className={classes.card}>

                    <Skeleton
                        width="120px"
                        height="30px"
                        radius="4px" />

                    <Skeleton
                        width="50px"
                        height="40px"
                        radius="4px" />

                </article>
            ))
        }
    </section>

};
export default SummaryCardsSkeleton;