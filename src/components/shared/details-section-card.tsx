import classes from "./details-section-card.module.css";

type DetailsSectionCardProps = {
    title: string;
    children: React.ReactNode;
};

const DetailsSectionCard = (
    {
        title,
        children,
    }: DetailsSectionCardProps) => {


    return (
        <section className={classes.card}>

            <div className={classes.header}>
                <h2 className={classes.title}>
                    {title}
                </h2>
            </div>

            <div className={classes.content}>
                {children}
            </div>

        </section>
    );
};
export default DetailsSectionCard;