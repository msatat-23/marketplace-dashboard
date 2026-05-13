import classes from "./users-empty-state.module.css";

export default function UsersEmptyState() {
    return (
        <section className={classes.emptyState}>
            <h2 className={classes.title}>لا يوجد مستخدمون</h2>
            <p className={classes.description}>
                لم يتم العثور على أي مستخدمين مطابق��ن للفلاتر الحالية.
            </p>
        </section>
    );
}