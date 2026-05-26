import { useEffect, useState } from "react";
import classes from "./category-attributes-filter-bar.module.css";
import type { CategoryAttributesFilters } from "../types/category-attributes.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import { useDebounce } from "../../../app/hooks/useDebounce";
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
    onSortOrderChange: (value: CategoryAttributesFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

const CategoryAttributesFilterBar = ({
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
        <section className={classes.filterBar}>
            <div className={classes.grid}>
                <FieldWrapper label="البحث">
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="ابحث باسم الخاصية"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                </FieldWrapper>

                <FieldWrapper label="نوع البيانات">
                    <AppSelect<CategoryAttributesFilters["dataType"]>
                        options={categoryAttributeDataTypeOptions}
                        value={filters.dataType}
                        onChange={onDataTypeChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<CategoryAttributesFilters["isActive"]>
                        options={categoryAttributeActiveOptions}
                        value={filters.isActive}
                        onChange={onIsActiveChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="الإلزامية">
                    <AppSelect<CategoryAttributesFilters["isRequired"]>
                        options={categoryAttributeRequiredOptions}
                        value={filters.isRequired}
                        onChange={onIsRequiredChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="قابلية التصفية">
                    <AppSelect<CategoryAttributesFilters["isFilterable"]>
                        options={categoryAttributeFilterableOptions}
                        value={filters.isFilterable}
                        onChange={onIsFilterableChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="قابلية الترتيب">
                    <AppSelect<CategoryAttributesFilters["isSortable"]>
                        options={categoryAttributeSortableOptions}
                        value={filters.isSortable}
                        onChange={onIsSortableChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="الظهور في البطاقة">
                    <AppSelect<CategoryAttributesFilters["showInCard"]>
                        options={categoryAttributeShowInCardOptions}
                        value={filters.showInCard}
                        onChange={onShowInCardChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="الترتيب حسب">
                    <AppSelect<CategoryAttributesFilters["sortBy"]>
                        options={categoryAttributeSortByOptions}
                        value={filters.sortBy}
                        onChange={onSortByChange}
                    />
                </FieldWrapper>

                <FieldWrapper label="اتجاه الترتيب">
                    <AppSelect<CategoryAttributesFilters["sortOrder"]>
                        options={categoryAttributeSortOrderOptions}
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

export default CategoryAttributesFilterBar;