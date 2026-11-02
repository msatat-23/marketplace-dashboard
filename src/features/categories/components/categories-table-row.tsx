import { useNavigate } from "react-router";
import classes from "./categories-table-row.module.css";
import type { CategoryListItem } from "../types/categories.types";
import TableActionBtn from "../../../components/btns/table-action-btn";



type CategoriesTableRowProps = {
    category: CategoryListItem;
    onEditCategory?: (category: CategoryListItem) => void;
};




const CategoriesTableRow = (
    {
        category,
        onEditCategory,
    }: CategoriesTableRowProps) => {

    const navigate = useNavigate();
    const isRoot = !category.parentId;



    return (
        <tr>
            <td>

                <div className={classes.categoryCell}>

                    <div className={classes.categoryInfo}>
                        <p className={classes.categoryName}>
                            {category.name}
                        </p>
                        <p className={classes.categoryId}>
                            {category.id}
                        </p>
                    </div>

                </div>

            </td>

            <td>

                <span className={`${classes.badge} ${isRoot ? classes.rootBadge : classes.childBadge}`}>
                    {isRoot ? "رئيسي" : "فرعي"}
                </span>

            </td>

            <td>
                {category.parentName || "--"}
            </td>

            <td>

                <span className={`${classes.badge} ${category.isActive ? classes.activeBadge : classes.inactiveBadge}`} >
                    {category.isActive ? "نشط" : "غير نشط"}
                </span>

            </td>

            <td>

                <span className={`${classes.badge} ${category.showOnHome ? classes.homeBadge : classes.notHomeBadge}`} >
                    {category.showOnHome ? "ظاهر" : "مخفي"}
                </span>

            </td>

            <td>
                {category.childrenCount}
            </td>

            <td>
                {category.attributesCount}
            </td>

            <td>
                {category.sortOrder}
            </td>

            <td>

                <div className={classes.actions}>

                    <TableActionBtn
                        text="تعديل"
                        variant="secondary"
                        onClick={() => onEditCategory?.(category)} />

                    <TableActionBtn
                        text="الخصائص"
                        onClick={() => navigate(`/categories/${category.id}/attributes`)} />

                </div>

            </td>

        </tr>
    );
};

export default CategoriesTableRow;