import classes from "./store-applications-filter-bar.module.css";
import type { StoreApplicationsFilters } from "../types/store-applications.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import {
    storeApplicationStatusOptions,
    storeApplicationSortByOptions,
    storeApplicationSortOrderOptions,
} from "../constants/store-applications-select-options";
import CityAsyncSelect from "../../../components/shared/city-async-select";
import SearchInput from "../../../components/shared/search-input";
import ClearFiltersButton from "../../../components/shared/clear-filters-btn";



type StoreApplicationsFilterBarProps = {
    filters: StoreApplicationsFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: StoreApplicationsFilters["status"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: StoreApplicationsFilters["sortBy"]) => void;
    onSortOrderChange: (value: StoreApplicationsFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

export default function StoreApplicationsFilterBar({
    filters,
    onSearchChange,
    onStatusChange,
    onCityChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: StoreApplicationsFilterBarProps) {



    return (
        <section className={classes.filterBar}>

            <div className={classes.grid}>

                <FieldWrapper label="البحث">
                    <SearchInput
                        value={filters.search}
                        onChange={onSearchChange}
                        placeholder="ابحث باسم المتجر أو مقدم الطلب أو الإيميل" />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<StoreApplicationsFilters["status"]>
                        options={storeApplicationStatusOptions}
                        value={filters.status}
                        onChange={onStatusChange} />
                </FieldWrapper>

                <FieldWrapper label="المدينة">
                    <CityAsyncSelect
                        value={filters.cityId}
                        onChange={onCityChange} />
                </FieldWrapper>

                <FieldWrapper label="الترتيب حسب">
                    <AppSelect<StoreApplicationsFilters["sortBy"]>
                        value={filters.sortBy}
                        options={storeApplicationSortByOptions}
                        onChange={onSortByChange} />
                </FieldWrapper>

                <FieldWrapper label="اتجاه الترتيب">
                    <AppSelect<StoreApplicationsFilters["sortOrder"]>
                        options={storeApplicationSortOrderOptions}
                        value={filters.sortOrder}
                        onChange={onSortOrderChange} />
                </FieldWrapper>

            </div>

            <div className={classes.actions}>
                <ClearFiltersButton
                    onClick={onClearFilters} />
            </div>

        </section>
    );
}