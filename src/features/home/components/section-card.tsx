import type { ReactNode } from "react";
import classes from "./section-card.module.css";

type DashboardSectionCardProps = {
    title: string;
    subtitle: string;
    children: ReactNode;
    className?: string;
};

export default function DashboardSectionCard({
    title,
    subtitle,
    children,
    className = "",
}: DashboardSectionCardProps) {
    return (
        <article className={`${classes.card} ${className}`}>
            <div className={classes.cardHeader}>
                <div>
                    <h3 className={classes.cardTitle}>{title}</h3>
                    <p className={classes.cardSubtitle}>{subtitle}</p>
                </div>
            </div>
            {children}
        </article>
    );
}