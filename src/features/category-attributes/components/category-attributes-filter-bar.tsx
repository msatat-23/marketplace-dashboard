import { useEffect, useState } from "react";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import AppInput from "../../../components/shared/app-input";
import FilterBarCard from "../../../components/shared/filter-bar-card";
import { useDebounce } from "../../../app/hooks/useDebounce";
import type { CategoryAttributesFilters } from "../types/category-attributes.types";
import {
    categoryAttributeActiveOptions,
    categoryAttributeDataTypeOptions,
    categoryAttributeFilterableOptions,
    categoryAttributeRequiredOptions,
    categoryAttributeShowInCardOptions,
    categoryAttributeSortableOptions,
    categoryAttributeSortByOptions,
    categoryAttributeSortOrderOptions,
} from "../constants/category-attributes-select-options";


type CategoryAttributesFilterBarProps = {
    filters: CategoryAttributesFilters;
    onSearchChange: (value: string) => void;
    onDataTypeChange: (value: CategoryAttributesFilters["dataType"]) => void;
    onIsActiveChange: (value: CategoryAttributesFilters["isActive"]) => void;
    onIsRequiredChange: (value: CategoryAttributesFilters["isRequired"]) => void;
    onIsFilterableChange: (
        value: CategoryAttributesFilters["isFilterable"]
    ) => void;
    onIsSortableChange: (
        value: CategoryAttributesFilters["isSortable"]
    ) => void;
    onShowInCardChange: (
        value: CategoryAttributesFilters["showInCard"]
    ) => void;
    onSortByChange: (value: CategoryAttributesFilters["sortBy"]) => void;
    onSortOrderChange: (
        value: CategoryAttributesFilters["sortOrder"]
    ) => void;
    onClearFilters: () => void;
};


const CategoryAttributesFilterBar = (
    {
        filters,
        onSearchChange,
        onDataTypeChange,
        onIsActiveChange,
        onIsRequiredChange,
        onIsFilterableChange,
        onIsSortableChange,
        onShowInCardChange,
        onSortByChange,
        onSortOrderChange,
        onClearFilters,
    }: CategoryAttributesFilterBarProps) => {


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
                    placeholder="ابحث باسم الخاصية"
                    onChange={setSearchValue} />
            </FieldWrapper>

            <FieldWrapper label="نوع البيانات">
                <AppSelect<CategoryAttributesFilters["dataType"]>
                    value={filters.dataType}
                    options={categoryAttributeDataTypeOptions}
                    onChange={onDataTypeChange}
                    placeholder="نوع البيانات" />
            </FieldWrapper>

            <FieldWrapper label="الحالة">
                <AppSelect<CategoryAttributesFilters["isActive"]>
                    value={filters.isActive}
                    options={categoryAttributeActiveOptions}
                    onChange={onIsActiveChange}
                    placeholder="الحالة" />
            </FieldWrapper>

            <FieldWrapper label="الإلزامية">
                <AppSelect<CategoryAttributesFilters["isRequired"]>
                    value={filters.isRequired}
                    options={categoryAttributeRequiredOptions}
                    onChange={onIsRequiredChange}
                    placeholder="الإلزامية" />
            </FieldWrapper>

            <FieldWrapper label="قابلية التصفية">
                <AppSelect<CategoryAttributesFilters["isFilterable"]>
                    value={filters.isFilterable}
                    options={categoryAttributeFilterableOptions}
                    onChange={onIsFilterableChange}
                    placeholder="قابلية التصفية" />
            </FieldWrapper>

            <FieldWrapper label="قابلية الترتيب">
                <AppSelect<CategoryAttributesFilters["isSortable"]>
                    value={filters.isSortable}
                    options={categoryAttributeSortableOptions}
                    onChange={onIsSortableChange}
                    placeholder="قابلية الترتيب" />
            </FieldWrapper>

            <FieldWrapper label="الظهور في البطاقة">
                <AppSelect<CategoryAttributesFilters["showInCard"]>
                    value={filters.showInCard}
                    options={categoryAttributeShowInCardOptions}
                    onChange={onShowInCardChange}
                    placeholder="الظهور في البطاقة" />
            </FieldWrapper>

            <FieldWrapper label="الترتيب حسب">
                <AppSelect<CategoryAttributesFilters["sortBy"]>
                    value={filters.sortBy}
                    options={categoryAttributeSortByOptions}
                    onChange={onSortByChange}
                    placeholder="الترتيب حسب" />
            </FieldWrapper>

            <FieldWrapper label="اتجاه الترتيب">
                <AppSelect<CategoryAttributesFilters["sortOrder"]>
                    value={filters.sortOrder}
                    options={categoryAttributeSortOrderOptions}
                    onChange={onSortOrderChange}
                    placeholder="اتجاه الترتيب" />
            </FieldWrapper>

        </FilterBarCard>
    );
};

export default CategoryAttributesFilterBar;