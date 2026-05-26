import classes from "./category-attributes-summary-cards.module.css";
import type { CategoryAttributesSummary } from "../types/category-attributes.types";

type CategoryAttributesSummaryCardsProps = {
    summary: CategoryAttributesSummary;
};

const CategoryAttributesSummaryCards = ({
    summary,
}: CategoryAttributesSummaryCardsProps) => {
    const items = [
        {
            title: "إجمالي الخصائص",
            value: summary.totalAttributes,
        },
        {
            title: "الخصائص النشطة",
            value: summary.activeAttributes,
        },
        {
            title: "الخصائص الإجبارية",
            value: summary.requiredAttributes,
        },
        {
            title: "القابلة للتصفية",
            value: summary.filterableAttributes,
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

export default CategoryAttributesSummaryCards;