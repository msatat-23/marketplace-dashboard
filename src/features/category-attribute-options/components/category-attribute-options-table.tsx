import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import CategoryAttributeOptionsTableRow from "./category-attribute-options-table-row";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";
import AppTable from "../../../components/shared/table-card";

type CategoryAttributeOptionsTableProps = {
    options: CategoryAttributeOptionListItem[];
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsTable = (
    {
        options,
        onEditOption,
    }: CategoryAttributeOptionsTableProps) => {

    return (
        <DesktopOnlyCard>
            <AppTable
                headers={[
                    "القيمة",
                    "الحالة",
                    "الترتيب",
                    "الإجراءات"]}
                isEmpty={options.length === 0}
                emptyTitle="لا توجد نتائج"
                emptyDescription="لم يتم العثور على خيارات مطابقة للفلاتر الحالية.">
                {
                    options.map((option) => (
                        <CategoryAttributeOptionsTableRow
                            key={option.id}
                            option={option}
                            onEditOption={onEditOption}
                        />))
                }
            </AppTable>
        </DesktopOnlyCard>
    );
};

export default CategoryAttributeOptionsTable;