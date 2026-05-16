import classes from "./summary-cards.module.css";

type SummaryCardItemType = {
    title: string;
    value: number;
};

type SummaryCardsProps = {
    items: SummaryCardItemType[];
};

const SummaryCards = ({ items }: SummaryCardsProps) => {


    return (
        <section className={classes.grid}>
            {
                items.map((item) => (
                    <article key={item.title} className={classes.card}>
                        <p className={classes.cardTitle}>
                            {item.title}
                        </p>
                        <h2 className={classes.cardValue}>
                            {item.value}
                        </h2>
                    </article>
                ))
            }
        </section>
    );
};

export default SummaryCards
