import classes from "./stores-filter-bar.module.css";
import type { StoresFilters } from "../types/stores.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import CityAsyncSelect from "../../../components/shared/city-async-select";
import {
    storeSortByOptions,
    storeSortOrderOptions,
    storeStatusOptions,
    storeVerificationOptions,
} from "../constants/stores-select-options";
import SearchInput from "../../../components/shared/search-input";
import ClearFiltersButton from "../../../components/shared/clear-filters-btn";

type StoresFilterBarProps = {
    filters: StoresFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: StoresFilters["status"]) => void;
    onCityChange: (value: string) => void;
    onIsVerifiedChange: (value: StoresFilters["isVerified"]) => void;
    onSortByChange: (value: StoresFilters["sortBy"]) => void;
    onSortOrderChange: (value: StoresFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

const StoresFilterBar = ({
    filters,
    onSearchChange,
    onStatusChange,
    onCityChange,
    onIsVerifiedChange,
    onSortByChange,
    onSortOrderChange,
    onClearFilters,
}: StoresFilterBarProps) => {




    return (
        <section className={classes.filterBar}>

            <div className={classes.grid}>

                <FieldWrapper label="البحث">
                    <SearchInput
                        value={filters.search}
                        onChange={onSearchChange}
                        placeholder="ابحث باسم المتجر أو المالك أو الإيميل" />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<StoresFilters["status"]>
                        options={storeStatusOptions}
                        value={filters.status}
                        onChange={onStatusChange} />
                </FieldWrapper>

                <FieldWrapper label="المدينة">
                    <CityAsyncSelect
                        value={filters.cityId}
                        onChange={onCityChange} />
                </FieldWrapper>

                <FieldWrapper label="التوثيق">
                    <AppSelect<StoresFilters["isVerified"]>
                        options={storeVerificationOptions}
                        value={filters.isVerified}
                        onChange={onIsVerifiedChange} />
                </FieldWrapper>

                <FieldWrapper label="الترتيب حسب">
                    <AppSelect<StoresFilters["sortBy"]>
                        options={storeSortByOptions}
                        value={filters.sortBy}
                        onChange={onSortByChange} />
                </FieldWrapper>

                <FieldWrapper label="اتجاه الترتيب">
                    <AppSelect<StoresFilters["sortOrder"]>
                        options={storeSortOrderOptions}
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
};

export default StoresFilterBar;