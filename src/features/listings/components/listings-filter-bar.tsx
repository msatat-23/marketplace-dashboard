import type { ListingsFilters } from "../types/listings.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import SearchInput from "../../../components/shared/search-input";
import FilterBarCard from "../../../components/shared/filter-bar-card";
import {
    listingSellerTypeOptions,
    listingSortByOptions,
    listingSortOrderOptions,
    listingStatusOptions,
} from "../constants/listings-select-options";


type ListingsFilterBarProps = {
    filters: ListingsFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: ListingsFilters["status"]) => void;
    onSellerTypeChange: (value: ListingsFilters["sellerType"]) => void;
    onSortByChange: (value: ListingsFilters["sortBy"]) => void;
    onSortOrderChange: (value: ListingsFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};


const ListingsFilterBar = (
    {
        filters,
        onSearchChange,
        onStatusChange,
        onSellerTypeChange,
        onSortByChange,
        onSortOrderChange,
        onClearFilters,
    }: ListingsFilterBarProps) => {



    return (
        <FilterBarCard onClearFilters={onClearFilters}>

            <FieldWrapper label="البحث">
                <SearchInput
                    value={filters.search}
                    onChange={onSearchChange}
                    placeholder="ابحث بعنوان الإعلان أو اسم المعلن أو المتجر" />
            </FieldWrapper>

            <FieldWrapper label="الحالة">
                <AppSelect<ListingsFilters["status"]>
                    options={listingStatusOptions}
                    value={filters.status}
                    onChange={onStatusChange} />
            </FieldWrapper>

            <FieldWrapper label="نوع البائع">
                <AppSelect<ListingsFilters["sellerType"]>
                    options={listingSellerTypeOptions}
                    value={filters.sellerType}
                    onChange={onSellerTypeChange} />
            </FieldWrapper>

            <FieldWrapper label="الترتيب حسب">
                <AppSelect<ListingsFilters["sortBy"]>
                    options={listingSortByOptions}
                    value={filters.sortBy}
                    onChange={onSortByChange} />
            </FieldWrapper>

            <FieldWrapper label="اتجاه الترتيب">
                <AppSelect<ListingsFilters["sortOrder"]>
                    options={listingSortOrderOptions}
                    value={filters.sortOrder}
                    onChange={onSortOrderChange} />
            </FieldWrapper>

        </FilterBarCard>
    );
};

export default ListingsFilterBar;