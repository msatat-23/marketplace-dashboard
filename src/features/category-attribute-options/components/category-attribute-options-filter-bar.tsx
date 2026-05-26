import { useEffect, useState } from "react";
import classes from "./category-attribute-options-filter-bar.module.css";
import type { CategoryAttributeOptionsFilters } from "../types/category-attribute-options.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import { useDebounce } from "../../../app/hooks/useDebounce";
import {
    categoryAttributeOptionActiveOptions,
    categoryAttributeOptionSortByOptions,
    categoryAttributeOptionSortOrderOptions,
} from "../constants/category-attribute-options-select-options";

type CategoryAttributeOptionsFilterBarProps = {
    filters: CategoryAttributeOptionsFilters;
    onSearchChange: (value: string) => void;
    onIsActiveChange: (
        value: CategoryAttributeOptionsFilters["isActive"]
    ) => void;
    onSortByChange: (
        value: CategoryAttributeOptionsFilters["sortBy"]
    ) => void;
    onSortOrderChange: (
        value: CategoryAttributeOptionsFilters["sortOrder"]
    ) => void;
    onClearFilters: () => void;
};

const CategoryAttributeOptionsFilterBar = ({
    filters,
    onSearchChange,
    onIsActiveChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: CategoryAttributeOptionsFilterBarProps) => {
    const [searchValue, setSearchValue] = useState(filters.search);
    const debouncedValue = useDebounce(searchValue, 500);

    useEffect(() => {
        onSearchChange(debouncedValue);
    }, [debouncedValue, onSearchChange]);

    return (
        <section className={classes.filterBar}>
            <div className={classes.grid}>
                <FieldWrapper label="البحث">
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="ابحث بقيمة الخيار"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<CategoryAttributeOptionsFilters["isActive"]>
                        options={categoryAttributeOptionActiveOptions}
                        value={filters.isActive}
                        onChange={onIsActiveChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="الترتيب حسب">
                    <AppSelect<CategoryAttributeOptionsFilters["sortBy"]>
                        options={categoryAttributeOptionSortByOptions}
                        value={filters.sortBy}
                        onChange={onSortByChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="اتجاه الترتيب">
                    <AppSelect<CategoryAttributeOptionsFilters["sortOrder"]>
                        options={categoryAttributeOptionSortOrderOptions}
                        value={filters.sortOrder}
                        onChange={onSortOrderChange}
                    />
                </FieldWrapper>
            </div>

            <div className={classes.actions}>
                <button
                    type="button"
                    className={classes.clearButton}
                    onClick={onClearFilters}
                >
                    مسح الفلاتر
                </button>
            </div>
        </section>
    );
};

export default CategoryAttributeOptionsFilterBar;