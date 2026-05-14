import classes from "./store-applications-summary-cards.module.css";
import type { StoreApplicationsSummary } from "../types/store-applications.types";

type StoreApplicationsSummaryCardsProps = {
    summary: StoreApplicationsSummary;
};

export default function StoreApplicationsSummaryCards({
    summary,
}: StoreApplicationsSummaryCardsProps) {
    const items = [
        {
            title: "إجمالي الطلبات",
            value: summary.totalApplications,
        },
        {
            title: "بانتظار المراجعة",
            value: summary.pendingApplications,
        },
        {
            title: "تمت الموافقة",
            value: summary.approvedApplications,
        },
        {
            title: "تحتاج تعديلات",
            value: summary.needsChangesApplications,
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
}