import classes from "./category-attribute-options-summary-cards.module.css";
import type { CategoryAttributeOptionsSummary } from "../types/category-attribute-options.types";

type CategoryAttributeOptionsSummaryCardsProps = {
    summary: CategoryAttributeOptionsSummary;
};

const CategoryAttributeOptionsSummaryCards = ({
    summary,
}: CategoryAttributeOptionsSummaryCardsProps) => {
    const items = [
        {
            title: "إجمالي الخيارات",
            value: summary.totalOptions,
        },
        {
            title: "الخيارات النشطة",
            value: summary.activeOptions,
        },
    ];

    return (
        <section className={classes.grid}>
            {items.map((item) => (
                <article key={item.title} className={classes.card}>
                    <p className={classes.cardTitle}>{item.title}</p>
                    <h2 className={classes.cardValue}>{item.value}</h2>
                </article>
            ))}
        </section>
    );
};

export default CategoryAttributeOptionsSummaryCards;