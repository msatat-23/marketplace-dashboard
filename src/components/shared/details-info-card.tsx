import classes from "./details-info-card.module.css";

export type DetailsInfoItem = {
    label: string;
    value: React.ReactNode;
    fullWidth?: boolean;
};

type DetailsInfoCardProps = {
    title: string;
    items: DetailsInfoItem[];
    columns?: 1 | 2 | 3;
};

const DetailsInfoCard = ({
    title,
    items,
    columns = 2,
}: DetailsInfoCardProps) => {
    return (
        <section className={classes.card}>
            <div className={classes.header}>
                <h2 className={classes.title}>{title}</h2>
            </div>

            <div
                className={`${classes.grid} ${columns === 1
                    ? classes.oneColumn
                    : columns === 3
                        ? classes.threeColumns
                        : classes.twoColumns
                    }`}
            >
                {items.map((item, index) => (
                    <div
                        key={`${item.label}-${index}`}
                        className={`${classes.item} ${item.fullWidth ? classes.fullWidth : ""
                            }`}
                    >
                        <span className={classes.label}>{item.label}</span>
                        <div className={classes.value}>{item.value}</div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default DetailsInfoCard;