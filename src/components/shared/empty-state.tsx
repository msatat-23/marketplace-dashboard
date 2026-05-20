import classes from "./empty-state.module.css";


type EmptyStateProps = {
    title: string;
    description: string;
};


const EmptyState = ({ title, description }: EmptyStateProps) => {


    return (
        <section className={classes.emptyState}>
            <h2 className={classes.title}>{title}</h2>
            <p className={classes.description}>
                {description}
            </p>
        </section>
    );
};
export default EmptyState;