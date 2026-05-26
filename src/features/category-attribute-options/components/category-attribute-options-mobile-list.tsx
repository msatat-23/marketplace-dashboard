import classes from "./category-attribute-options-mobile-list.module.css";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import CategoryAttributeOptionsCard from "./category-attribute-options-card";

type CategoryAttributeOptionsMobileListProps = {
    options: CategoryAttributeOptionListItem[];
    onEditOption?: (option: CategoryAttributeOptionListItem) => void;
};

const CategoryAttributeOptionsMobileList = ({
    options,
    onEditOption,
}: CategoryAttributeOptionsMobileListProps) => {
    return (
        <section className={classes.list}>
            {options.map((option) => (
                <CategoryAttributeOptionsCard
                    key={option.id}
                    option={option}
                    onEditOption={onEditOption}
                />
            ))}
        </section>
    );
};

export default CategoryAttributeOptionsMobileList;