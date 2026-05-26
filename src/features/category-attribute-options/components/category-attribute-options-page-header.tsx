import classes from "./category-attribute-options-page-header.module.css";

type CategoryAttributeOptionsPageHeaderProps = {
    attributeName: string;
    dataType: string;
    totalOptions: number;
    onRefresh: () => void;
    onAddOption: () => void;
};

const CategoryAttributeOptionsPageHeader = ({
    attributeName,
    dataType,
    totalOptions,
    onRefresh,
    onAddOption,
}: CategoryAttributeOptionsPageHeaderProps) => {
    return (
        <section className={classes.header}>
            <div>
                <div className={classes.topRow}>
                    <h1 className={classes.title}>خيارات الخاصية</h1>
                    <span className={classes.typeBadge}>{dataType}</span>
                </div>

                <p className={classes.subtitle}>
                    إدارة الخيارات المتاحة للخاصية:
                    <span className={classes.attributeName}> {attributeName}</span>
                </p>
            </div>

            <div className={classes.actions}>
                <span className={classes.countBadge}>
                    إجمالي الخيارات: {totalOptions}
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
                    onClick={onAddOption}
                >
                    إضافة خيار
                </button>
            </div>
        </section>
    );
};

export default CategoryAttributeOptionsPageHeader;