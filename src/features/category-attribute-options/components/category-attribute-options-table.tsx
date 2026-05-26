import classes from "./category-attribute-options-table.module.css";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import CategoryAttributeOptionsTableRow from "./category-attribute-options-table-row";

type CategoryAttributeOptionsTableProps = {
    options: CategoryAttributeOptionListItem[];
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsTable = ({
    options,
    onEditOption,
}: CategoryAttributeOptionsTableProps) => {
    return (
        <div className={classes.tableWrapper}>
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>القيمة</th>
                        <th>الحالة</th>
                        <th>الترتيب</th>
                        <th>الإجراءات</th>
                    </tr>
                </thead>

                <tbody>
                    {options.map((option) => (
                        <CategoryAttributeOptionsTableRow
                            key={option.id}
                            option={option}
                            onEditOption={onEditOption}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CategoryAttributeOptionsTable;