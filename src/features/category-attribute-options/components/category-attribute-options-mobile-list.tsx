import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import CategoryAttributeOptionsCard from "./category-attribute-options-card";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";
import EmptyState from "../../../components/shared/empty-state";

type CategoryAttributeOptionsMobileListProps = {
    options: CategoryAttributeOptionListItem[];
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsMobileList = (
    {
        options,
        onEditOption,
    }: CategoryAttributeOptionsMobileListProps) => {

    if (options.length === 0) {
        return <MobileOnlyCard>
            <EmptyState
                title="لاتوجد نتائج"
                description="لم يتم العثور على خيارات مطابقة للفلاتر الحالية." />
        </MobileOnlyCard>
    }

    return (
        <MobileOnlyCard>
            {
                options.map((option) => (
                    <CategoryAttributeOptionsCard
                        key={option.id}
                        option={option}
                        onEditOption={onEditOption} />))
            }
        </MobileOnlyCard>
    );
};

export default CategoryAttributeOptionsMobileList;