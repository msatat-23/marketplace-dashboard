import classes from "./category-attribute-options-card.module.css";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";

type CategoryAttributeOptionsCardProps = {
    option: CategoryAttributeOptionListItem;
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsCard = ({
    option,
    onEditOption,
}: CategoryAttributeOptionsCardProps) => {
    return (
        <article className={classes.card}>
            <div className={classes.top}>
                <div>
                    <h3 className={classes.valueText}>{option.value}</h3>
                    <p className={classes.valueMeta}>#{option.id.slice(0, 8)}</p>
                </div>

                <span
                    className={`${classes.badge} ${option.isActive ? classes.activeBadge : classes.inactiveBadge
                        }`}
                >
                    {option.isActive ? "نشط" : "غير نشط"}
                </span>
            </div>

            <p className={classes.detailItem}>الترتيب: {option.sortOrder}</p>

            <button
                type="button"
                className={classes.editButton}
                onClick={() => onEditOption?.(option)}
            >
                تعديل
            </button>
        </article>
    );
};

export default CategoryAttributeOptionsCard;