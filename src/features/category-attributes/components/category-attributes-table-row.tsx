import { useNavigate } from "react-router";
import classes from "./category-attributes-table-row.module.css";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import TableActionBtn from "../../../components/btns/table-action-btn";

type CategoryAttributesTableRowProps = {
    attribute: CategoryAttributeListItem;
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesTableRow = (
    {
        attribute,
        onEditAttribute,
    }: CategoryAttributesTableRowProps) => {
    const navigate = useNavigate();

    const isOptionType =
        attribute.dataType === "SELECT" ||
        attribute.dataType === "MULTI_SELECT";

    return (
        <tr>

            <td>

                <div className={classes.attributeCell}>
                    <div className={classes.attributeInfo}>
                        <p className={classes.attributeName}>
                            {attribute.name}
                        </p>
                    </div>
                </div>

            </td>

            <td>
                <span className={`${classes.badge} ${classes.dataTypeBadge}`}>
                    {attribute.dataType}
                </span>
            </td>

            <td>
                <div className={classes.flags}>
                    {
                        attribute.isRequired
                            ? <span className={`${classes.badge} ${classes.requiredBadge}`}>
                                إجباري
                            </span>
                            : null
                    }

                    {
                        attribute.isFilterable
                            ? <span className={`${classes.badge} ${classes.filterableBadge}`}>
                                قابل للتصفية
                            </span>
                            : null
                    }

                    {
                        attribute.isSortable
                            ? <span className={`${classes.badge} ${classes.sortableBadge}`}>
                                قابل للترتيب
                            </span>
                            : null
                    }

                    {
                        attribute.showInCard
                            ? <span className={`${classes.badge} ${classes.showInCardBadge}`}>
                                ظاهر في البطاقة
                            </span>
                            : null
                    }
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
                <span className={`${classes.badge} ${attribute.isActive ? classes.activeBadge : classes.inactiveBadge}`}>
                    {attribute.isActive ? "نشط" : "غير نشط"}
                </span>
            </td>

            <td>{attribute.sortOrder}</td>

            <td>

                <div className={classes.actions}>

                    <TableActionBtn
                        text="تعديل"
                        variant="secondary"
                        onClick={() => onEditAttribute?.(attribute)} />

                    <TableActionBtn
                        text="الخيارات"
                        disabled={!isOptionType}
                        onClick={() => navigate(`/category-attributes/${attribute.id}/options`)} />

                </div>

            </td>

        </tr>
    );
};

export default CategoryAttributesTableRow;