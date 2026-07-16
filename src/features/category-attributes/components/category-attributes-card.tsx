import { useNavigate } from "react-router";
import classes from "./category-attributes-card.module.css";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";

type CategoryAttributesCardProps = {
    attribute: CategoryAttributeListItem;
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesCard = (
    {
        attribute,
        onEditAttribute,
    }: CategoryAttributesCardProps) => {
    const navigate = useNavigate();

    const isOptionType =
        attribute.dataType === "SELECT" ||
        attribute.dataType === "MULTI_SELECT";



    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div>
                    <h3 className={classes.attributeName}>{attribute.name}</h3>
                    <p className={classes.attributeMeta}>{attribute.dataType}</p>
                </div>

                <span className={`${classes.badge} ${attribute.isActive ? classes.activeBadge : classes.inactiveBadge}`} >
                    {attribute.isActive ? "نشط" : "غير نشط"}
                </span>

            </div>

            <div className={classes.details}>

                <p className={classes.detailItem}>
                    يعتمد على: {attribute.dependsOnAttrName || "--"}
                </p>

                <p className={classes.detailItem}>
                    المرجع: {attribute.referenceSource || "--"}
                </p>

                <p className={classes.detailItem}>الوحدة: {attribute.unit || "--"}</p>

                <p className={classes.detailItem}>
                    عدد الخيارات: {attribute.optionsCount}
                </p>

                <p className={classes.detailItem}>الترتيب: {attribute.sortOrder}</p>

            </div>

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

            <div className={classes.actions}>

                <button
                    type="button"
                    className={classes.secondaryButton}
                    onClick={() => onEditAttribute?.(attribute)} >
                    تعديل
                </button>

                <button
                    type="button"
                    className={classes.primaryButton}
                    disabled={!isOptionType}
                    onClick={() =>
                        navigate(`/category-attributes/${attribute.id}/options`)}  >
                    الخيارات
                </button>

            </div>

        </article>
    );
};

export default CategoryAttributesCard;