import classes from "./category-attribute-options-table-row.module.css";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";

type CategoryAttributeOptionsTableRowProps = {
    option: CategoryAttributeOptionListItem;
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsTableRow = ({
    option,
    onEditOption,
}: CategoryAttributeOptionsTableRowProps) => {
    return (
        <tr>
            <td>
                <div className={classes.valueCell}>
                    <p className={classes.valueText}>{option.value}</p>
                    <span className={classes.valueMeta}>#{option.id.slice(0, 8)}</span>
                </div>
            </td>

            <td>
                <span
                    className={`${classes.badge} ${option.isActive ? classes.activeBadge : classes.inactiveBadge
                        }`}
                >
                    {option.isActive ? "نشط" : "غير نشط"}
                </span>
            </td>

            <td>{option.sortOrder}</td>

            <td>
                <button
                    type="button"
                    className={classes.editButton}
                    onClick={() => onEditOption?.(option)}
                >
                    تعديل
                </button>
            </td>
        </tr>
    );
};

export default CategoryAttributeOptionsTableRow;