import classes from "./category-attributes-table.module.css";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import CategoryAttributesTableRow from "./category-attributes-table-row";

type CategoryAttributesTableProps = {
    attributes: CategoryAttributeListItem[];
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesTable = ({
    attributes,
    onEditAttribute,
}: CategoryAttributesTableProps) => {
    return (
        <div className={classes.tableWrapper}>
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>الخاصية</th>
                        <th>نوع البيانات</th>
                        <th>الإعدادات</th>
                        <th>يعتمد على</th>
                        <th>المرجع / الوحدة</th>
                        <th>الخيارات</th>
                        <th>الحالة</th>
                        <th>الترتيب</th>
                        <th>الإجراءات</th>
                    </tr>
                </thead>

                <tbody>
                    {attributes.map((attribute) => (
                        <CategoryAttributesTableRow
                            key={attribute.id}
                            attribute={attribute}
                            onEditAttribute={onEditAttribute}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CategoryAttributesTable;