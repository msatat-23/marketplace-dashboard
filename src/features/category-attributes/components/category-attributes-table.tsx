import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import CategoryAttributesTableRow from "./category-attributes-table-row";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";
import AppTable from "../../../components/shared/table-card";


type CategoryAttributesTableProps = {
    attributes: CategoryAttributeListItem[];
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};


const CategoryAttributesTable = (
    {
        attributes,
        onEditAttribute,
    }: CategoryAttributesTableProps) => {


    return (
        <DesktopOnlyCard>
            <AppTable
                headers={[
                    "الخاصية",
                    "نوع البيانات",
                    "الإعدادات",
                    "يعتمد على",
                    "المرجع / الوحدة",
                    "الخيارات",
                    "الحالة",
                    "الترتيب",
                    "الإجراءات",
                ]}
                isEmpty={attributes.length === 0}
                emptyTitle="لا توجد نتائج"
                emptyDescription="لم يتم العثور على خصائص مطابقة للفلاتر الحالية." >
                {
                    attributes.map((attribute) => (
                        <CategoryAttributesTableRow
                            key={attribute.id}
                            attribute={attribute}
                            onEditAttribute={onEditAttribute} />))
                }
            </AppTable>
        </DesktopOnlyCard>
    );
};

export default CategoryAttributesTable;