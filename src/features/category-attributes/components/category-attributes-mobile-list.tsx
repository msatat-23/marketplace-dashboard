import classes from "./category-attributes-mobile-list.module.css";
import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import CategoryAttributesCard from "./category-attributes-card";

type CategoryAttributesMobileListProps = {
    attributes: CategoryAttributeListItem[];
    onEditAttribute?: (attribute: CategoryAttributeListItem) => void;
};

const CategoryAttributesMobileList = ({
    attributes,
    onEditAttribute,
}: CategoryAttributesMobileListProps) => {
    return (
        <section className={classes.list}>
            {attributes.map((attribute) => (
                <CategoryAttributesCard
                    key={attribute.id}
                    attribute={attribute}
                    onEditAttribute={onEditAttribute}
                />
            ))}
        </section>
    );
};

export default CategoryAttributesMobileList;