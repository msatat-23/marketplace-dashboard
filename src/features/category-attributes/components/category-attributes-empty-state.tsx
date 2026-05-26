import classes from "./category-attributes-empty-state.module.css";

const CategoryAttributesEmptyState = () => {
    return (
        <section className={classes.emptyState}>
            <h2 className={classes.title}>لا توجد خصائص</h2>
            <p className={classes.description}>
                لم يتم العثور على خصائص مطابقة للفلاتر الحالية لهذا التصنيف.
            </p>
        </section>
    );
};

export default CategoryAttributesEmptyState;