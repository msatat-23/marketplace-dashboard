import { useNavigate } from "react-router";
import classes from "./category-attributes-table-row.module.css";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";

type CategoryAttributesTableRowProps = {
    attribute: CategoryAttributeListItem;
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesTableRow = ({
    attribute,
    onEditAttribute,
}: CategoryAttributesTableRowProps) => {
    const navigate = useNavigate();

    return (
        <tr>
            <td>
                <div className={classes.attributeInfo}>
                    <p className={classes.attributeName}>{attribute.name}</p>
                    <span className={classes.attributeMeta}>
                        #{attribute.id.slice(0, 8)}
                    </span>
                </div>
            </td>

            <td>
                <span className={`${classes.badge} ${classes.dataTypeBadge}`}>
                    {attribute.dataType}
                </span>
            </td>

            <td>
                <div className={classes.flagList}>
                    {attribute.isRequired ? (
                        <span className={`${classes.badge} ${classes.requiredBadge}`}>
                            إجباري
                        </span>
                    ) : null}

                    {attribute.isFilterable ? (
                        <span className={`${classes.badge} ${classes.filterableBadge}`}>
                            قابل للتصفية
                        </span>
                    ) : null}

                    {attribute.isSortable ? (
                        <span className={`${classes.badge} ${classes.sortableBadge}`}>
                            قابل للترتيب
                        </span>
                    ) : null}

                    {attribute.showInCard ? (
                        <span className={`${classes.badge} ${classes.showInCardBadge}`}>
                            ظاهر في البطاقة
                        </span>
                    ) : null}
                </div>
            </td>

            <td>{attribute.dependsOnAttrName || "--"}</td>

            <td>
                <div className={classes.referenceInfo}>
                    <span>{attribute.referenceSource || "--"}</span>
                    <span>{attribute.unit || "--"}</span>
                </div>
            </td>

            <td>{attribute.optionsCount}</td>

            <td>
                <span
                    className={`${classes.badge} ${attribute.isActive ? classes.activeBadge : classes.inactiveBadge
                        }`}
                >
                    {attribute.isActive ? "نشط" : "غير نشط"}
                </span>
            </td>

            <td>{attribute.sortOrder}</td>

            <td>
                <div className={classes.actions}>
                    <button
                        type="button"
                        className={classes.secondaryButton}
                        onClick={() => onEditAttribute?.(attribute)}
                    >
                        تعديل
                    </button>

                    <button
                        type="button"
                        className={classes.primaryButton}
                        disabled={
                            !(
                                attribute.dataType === "SELECT" ||
                                attribute.dataType === "MULTI_SELECT"
                            )
                        }
                        onClick={() =>
                            navigate(`/category-attributes/${attribute.id}/options`)
                        }
                    >
                        الخيارات
                    </button>
                </div>
            </td>
        </tr>
    );
};

export default CategoryAttributesTableRow;