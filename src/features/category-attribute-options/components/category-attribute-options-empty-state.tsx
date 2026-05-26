import classes from "./category-attribute-options-empty-state.module.css";

const CategoryAttributeOptionsEmptyState = () => {
    return (
        <section className={classes.emptyState}>
            <h2 className={classes.title}>لا توجد خيارات</h2>
            <p className={classes.description}>
                لم يتم العثور على خيارات مطابقة للفلاتر الحالية لهذه الخاصية.
            </p>
        </section>
    );
};

export default CategoryAttributeOptionsEmptyState;