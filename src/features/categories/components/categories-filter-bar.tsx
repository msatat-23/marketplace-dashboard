import type { CategoriesFilters } from "../types/categories.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import {
    categoriesActiveOptions,
    categoriesParentFilterOptions,
    categoriesShowOnHomeOptions,
    categoriesSortByOptions,
    categoriesSortOrderOptions,
} from "../constants/categories-select-options";
import FilterBarCard from "../../../components/shared/filter-bar-card";
import SearchInput from "../../../components/shared/search-input";
import CategoryAsyncSelect from "./category-async-select";

type CategoriesFilterBarProps = {
    filters: CategoriesFilters;
    onSearchChange: (value: string) => void;
    onParentFilterChange: (value: CategoriesFilters["parentFilter"]) => void;
    onParentIdChange: (value: string) => void;
    onIsActiveChange: (value: CategoriesFilters["isActive"]) => void;
    onShowOnHomeChange: (value: CategoriesFilters["showOnHome"]) => void;
    onSortByChange: (value: CategoriesFilters["sortBy"]) => void;
    onSortOrderChange: (value: CategoriesFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

const CategoriesFilterBar = ({
    filters,
    onSearchChange,
    onParentFilterChange,
    onParentIdChange,
    onIsActiveChange,
    onShowOnHomeChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: CategoriesFilterBarProps) => {



    return (
        <FilterBarCard onClearFilters={onClearFilters}>

            <FieldWrapper label="البحث">
                <SearchInput
                    value={filters.search}
                    onChange={onSearchChange}
                    placeholder="ابحث باسم التصنيف" />
            </FieldWrapper>

            <FieldWrapper label="التصنيف الرئيسي">
                <CategoryAsyncSelect
                    value={filters.parentId}
                    placeholder="اختر التصنيف"
                    isClearable={false}
                    onlyActive={true}
                    onChange={(value) => {
                        onParentIdChange(value);
                    }}
                    rootOptionLabel="الكل" />
            </FieldWrapper>

            <FieldWrapper label="نوع التصنيف">
                <AppSelect<CategoriesFilters["parentFilter"]>
                    options={categoriesParentFilterOptions}
                    value={filters.parentFilter}
                    onChange={onParentFilterChange} />
            </FieldWrapper>

            <FieldWrapper label="الحالة">
                <AppSelect<CategoriesFilters["isActive"]>
                    options={categoriesActiveOptions}
                    value={filters.isActive}
                    onChange={onIsActiveChange} />
            </FieldWrapper>

            <FieldWrapper label="الظهور في الرئيسية">
                <AppSelect<CategoriesFilters["showOnHome"]>
                    options={categoriesShowOnHomeOptions}
                    value={filters.showOnHome}
                    onChange={onShowOnHomeChange} />
            </FieldWrapper>

            <FieldWrapper label="الترتيب حسب">
                <AppSelect<CategoriesFilters["sortBy"]>
                    options={categoriesSortByOptions}
                    value={filters.sortBy}
                    onChange={onSortByChange} />
            </FieldWrapper>

            <FieldWrapper label="اتجاه الترتيب">
                <AppSelect<CategoriesFilters["sortOrder"]>
                    options={categoriesSortOrderOptions}
                    value={filters.sortOrder}
                    onChange={onSortOrderChange} />
            </FieldWrapper>

        </FilterBarCard>
    );
};

export default CategoriesFilterBar;