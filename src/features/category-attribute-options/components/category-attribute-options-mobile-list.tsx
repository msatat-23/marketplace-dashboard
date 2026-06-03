import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import CategoryAttributeOptionsCard from "./category-attribute-options-card";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type CategoryAttributeOptionsMobileListProps = {
    options: CategoryAttributeOptionListItem[];
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsMobileList = ({
    options,
    onEditOption,
}: CategoryAttributeOptionsMobileListProps) => {
    return (
        <MobileOnlyCard>
            {options.map((option) => (
                <CategoryAttributeOptionsCard
                    key={option.id}
                    option={option}
                    onEditOption={onEditOption}
                />
            ))}
        </MobileOnlyCard>
    );
};

export default CategoryAttributeOptionsMobileList;