import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import CategoryAttributesCard from "./category-attributes-card";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type CategoryAttributesMobileListProps = {
    attributes: CategoryAttributeListItem[];
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesMobileList = ({
    attributes,
    onEditAttribute,
}: CategoryAttributesMobileListProps) => {
    return (
        <MobileOnlyCard>
            {attributes.map((attribute) => (
                <CategoryAttributesCard
                    key={attribute.id}
                    attribute={attribute}
                    onEditAttribute={onEditAttribute}
                />
            ))}
        </MobileOnlyCard>
    );
};

export default CategoryAttributesMobileList;