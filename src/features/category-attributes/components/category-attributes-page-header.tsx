import classes from "./category-attributes-page-header.module.css";

type CategoryAttributesPageHeaderProps = {
    categoryName: string;
    categoryIsActive: boolean;
    totalAttributes: number;
    onRefresh: () => void;
    onAddAttribute: () => void;
};

const CategoryAttributesPageHeader = (
    {
        categoryName,
        categoryIsActive,
        totalAttributes,
        onRefresh,
        onAddAttribute,
    }: CategoryAttributesPageHeaderProps) => {



    return (
        <section className={classes.header}>
            <div>
                <div className={classes.topRow}>
                    <h1 className={classes.title}>خصائص التصنيف</h1>

                    <span
                        className={`${classes.statusBadge} ${categoryIsActive ? classes.activeBadge : classes.inactiveBadge
                            }`}
                    >
                        {categoryIsActive ? "التصنيف نشط" : "التصنيف غير نشط"}
                    </span>
                </div>

                <p className={classes.subtitle}>
                    إعداد خصائص التصنيف:
                    <span className={classes.categoryName}> {categoryName}</span>
                </p>
            </div>

            <div className={classes.actions}>
                <span className={classes.countBadge}>
                    إجمالي الخصائص: {totalAttributes}
                </span>

                <button
                    type="button"
                    className={classes.secondaryButton}
                    onClick={onRefresh}
                >
                    تحديث
                </button>

                <button
                    type="button"
                    className={classes.primaryButton}
                    onClick={onAddAttribute}
                >
                    إضافة خاصية
                </button>
            </div>
        </section>
    );
};

export default CategoryAttributesPageHeader;