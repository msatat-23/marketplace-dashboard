import type { CategoryListItem } from "../types/categories.types";
import CategoriesCard from "./categories-card";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";
import MobileList from "../../../components/shared/mobile-list";

type CategoriesMobileListProps = {
    categories: CategoryListItem[];
    onEditCategory?: (category: CategoryListItem) => void;
};


const CategoriesMobileList = (
    {
        categories,
        onEditCategory,
    }: CategoriesMobileListProps) => {



    return (
        <MobileOnlyCard>

            <MobileList
                isEmpty={categories.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على تصنيفات مطابقة للفلاتر الحالية.">

                {
                    categories.map((category) => (
                        <CategoriesCard
                            key={category.id}
                            category={category}
                            onEditCategory={onEditCategory} />))
                }

            </MobileList>

        </MobileOnlyCard>
    );
};

export default CategoriesMobileList;