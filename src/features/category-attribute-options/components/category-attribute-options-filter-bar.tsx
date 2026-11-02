// components/category-attribute-options-filter-bar.tsx

import { useEffect, useState } from "react";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import AppInput from "../../../components/shared/app-input";
import FilterBarCard from "../../../components/shared/filter-bar-card";
import { useDebounce } from "../../../app/hooks/useDebounce";
import type { CategoryAttributeOptionsFilters } from "../types/category-attribute-options.types";
import {
    categoryAttributeOptionActiveOptions,
    categoryAttributeOptionSortByOptions,
    categoryAttributeOptionSortOrderOptions,
} from "../constants/category-attribute-options-select-options";

type CategoryAttributeOptionsFilterBarProps = {
    filters: CategoryAttributeOptionsFilters;
    onSearchChange: (value: string) => void;
    onIsActiveChange: (value: CategoryAttributeOptionsFilters["isActive"]) => void;
    onSortByChange: (value: CategoryAttributeOptionsFilters["sortBy"]) => void;
    onSortOrderChange: (value: CategoryAttributeOptionsFilters["sortOrder"]) => void;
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
        <FilterBarCard onClearFilters={onClearFilters}>
            <FieldWrapper label="البحث">
                <AppInput
                    type="text"
                    value={searchValue}
                    placeholder="ابحث بقيمة الخيار"
                    onChange={setSearchValue}
                />
            </FieldWrapper>

            <FieldWrapper label="الحالة">
                <AppSelect<CategoryAttributeOptionsFilters["isActive"]>
                    options={categoryAttributeOptionActiveOptions}
                    value={filters.isActive}
                    onChange={onIsActiveChange}
                    placeholder="الحالة"
                />
            </FieldWrapper>

            <FieldWrapper label="الترتيب حسب">
                <AppSelect<CategoryAttributeOptionsFilters["sortBy"]>
                    options={categoryAttributeOptionSortByOptions}
                    value={filters.sortBy}
                    onChange={onSortByChange}
                    placeholder="الترتيب حسب"
                />
            </FieldWrapper>

            <FieldWrapper label="اتجاه الترتيب">
                <AppSelect<CategoryAttributeOptionsFilters["sortOrder"]>
                    options={categoryAttributeOptionSortOrderOptions}
                    value={filters.sortOrder}
                    onChange={onSortOrderChange}
                    placeholder="اتجاه الترتيب"
                />
            </FieldWrapper>
        </FilterBarCard>
    );
};

export default CategoryAttributeOptionsFilterBar;