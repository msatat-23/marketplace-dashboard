import classes from "./store-applications-empty-state.module.css";

export default function StoreApplicationsEmptyState() {
    return (
        <section className={classes.emptyState}>
            <h2 className={classes.title}>لا توجد طلبات متاجر</h2>
            <p className={classes.description}>
                لم يتم العثور على أي طلبات مطابقة للفلاتر الحالية.
            </p>
        </section>
    );
}