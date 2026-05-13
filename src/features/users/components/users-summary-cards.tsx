import classes from "./users-summary-cards.module.css";
import type { UsersSummary } from "../types/users.types";

type UsersSummaryCardsProps = {
    summary: UsersSummary;
};

export default function UsersSummaryCards({
    summary,
}: UsersSummaryCardsProps) {
    const items = [
        {
            title: "إجمالي المستخدمين",
            value: summary.totalUsers,
        },
        {
            title: "المستخدمون النشطون",
            value: summary.activeUsers,
        },
        {
            title: "المستخدمون المعلقون",
            value: summary.pendingUsers,
        },
        {
            title: "المستخدمون الموقوفون",
            value: summary.suspendedUsers,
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