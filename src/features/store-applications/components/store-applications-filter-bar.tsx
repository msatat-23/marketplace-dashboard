import classes from "./store-applications-filter-bar.module.css";
import type { StoreApplicationsFilters } from "../types/store-applications.types";
import FieldWrapper from "../../../components/shared/field-wrapper";
import AppSelect from "../../../components/shared/app-select";
import {
    storeApplicationStatusOptions,
    storeApplicationSortByOptions,
    storeApplicationSortOrderOptions,
} from "../constants/store-applications-select-options";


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
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="ابحث باسم المتجر أو مقدم الطلب أو الإيميل"
                        value={filters.search}
                        onChange={(e) => onSearchChange(e.target.value)} />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<StoreApplicationsFilters["status"]>
                        options={storeApplicationStatusOptions}
                        value={filters.status}
                        onChange={onStatusChange} />
                </FieldWrapper>

                <FieldWrapper label="المدينة">
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="city id أو selector لاحقًا"
                        value={filters.cityId}
                        onChange={(e) => onCityChange(e.target.value)} />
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
                <button
                    type="button"
                    className={classes.clearButton}
                    onClick={onClearFilters}>
                    مسح الفلاتر
                </button>
            </div>

        </section>
    );
}