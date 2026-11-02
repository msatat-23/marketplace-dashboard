import { useNavigate } from "react-router";
import classes from "./categories-card.module.css";
import type { CategoryListItem } from "../types/categories.types";

type CategoriesCardProps = {
    category: CategoryListItem;
    onEditCategory?: (category: CategoryListItem) => void;
};




const CategoriesCard = (
    {
        category,
        onEditCategory,
    }: CategoriesCardProps) => {


    const navigate = useNavigate();
    const isRoot = !category.parentId;



    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div className={classes.categoryInfo}>

                    <div>

                        <h3 className={classes.categoryName}>
                            {category.name}
                        </h3>
                        <p className={classes.categoryMeta}>
                            {isRoot ? "تصنيف رئيسي" : `يتبع لـ ${category.parentName || "--"}`}
                        </p>

                    </div>

                </div>

                <span className={`${classes.badge} ${category.isActive ? classes.activeBadge : classes.inactiveBadge}`} >
                    {category.isActive ? "نشط" : "غير نشط"}
                </span>

            </div>

            <div className={classes.details}>

                <p className={classes.detailItem}>
                    النوع: {isRoot ? "رئيسي" : "فرعي"}
                </p>

                <p className={classes.detailItem}>
                    الظهور في الرئيسية: {category.showOnHome ? "ظاهر" : "مخفي"}
                </p>

                <p className={classes.detailItem}>
                    عدد التصنيفات الفرعية: {category.childrenCount}
                </p>

                <p className={classes.detailItem}>
                    عدد الخصائص: {category.attributesCount}
                </p>

                <p className={classes.detailItem}>الترتيب: {category.sortOrder}</p>

            </div>

            <div className={classes.actions}>

                <button
                    type="button"
                    className={classes.secondaryButton}
                    onClick={() => onEditCategory?.(category)}  >
                    تعديل
                </button>

                <button
                    type="button"
                    className={classes.primaryButton}
                    onClick={() => navigate(`/categories/${category.id}/attributes`)} >
                    الخصائص
                </button>

            </div>

        </article>
    );
};

export default CategoriesCard;