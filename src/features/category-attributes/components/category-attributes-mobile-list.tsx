import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import CategoryAttributesCard from "./category-attributes-card";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";
import EmptyState from "../../../components/shared/empty-state";

type CategoryAttributesMobileListProps = {
    attributes: CategoryAttributeListItem[];
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesMobileList = ({
    attributes,
    onEditAttribute,
}: CategoryAttributesMobileListProps) => {

    if (attributes.length === 0) {
        return <MobileOnlyCard>
            <EmptyState
                title="لاتوجد نتائج"
                description="لم يتم العثور على خصائص مطابقة للفلاتر الحالية." />
        </MobileOnlyCard>
    }

    return (
        <MobileOnlyCard>
            {
                attributes.map((attribute) => (
                    <CategoryAttributesCard
                        key={attribute.id}
                        attribute={attribute}
                        onEditAttribute={onEditAttribute}
                    />))
            }
        </MobileOnlyCard>
    );
};

export default CategoryAttributesMobileList;