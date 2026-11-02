import type { CategoryListItem } from "../types/categories.types";
import CategoriesTableRow from "./categories-table-row";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";
import AppTable from "../../../components/shared/table-card";


type CategoriesTableProps = {
    categories: CategoryListItem[];
    onEditCategory?: (category: CategoryListItem) => void;
};


const CategoriesTable = ({
    categories,
    onEditCategory,
}: CategoriesTableProps) => {



    return (
        <DesktopOnlyCard>

            <AppTable
                headers={[
                    "التصنيف",
                    "النوع",
                    "الأب",
                    "الحالة",
                    "الرئيسية",
                    "التصنيفات الفرعية",
                    "الخصائص",
                    "الترتيب",
                    "الإجراءات",]}
                isEmpty={categories.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على تصنيفات مطابقة للفلاتر الحالية.">

                {
                    categories.map((category) => (
                        <CategoriesTableRow
                            key={category.id}
                            category={category}
                            onEditCategory={onEditCategory} />))
                }

            </AppTable>

        </DesktopOnlyCard>
    );
};

export default CategoriesTable;