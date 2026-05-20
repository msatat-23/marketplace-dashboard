import classes from "./users-filter-bar.module.css";

import AppSelect from "../../../components/shared/app-select";

import type { UsersFilters } from "../types/users.types";

import {
    userRoleOptions,
    userSortByOptions,
    userSortOrderOptions,
    userStatusOptions
} from "../constants/users-select-options";

import FieldWrapper from "../../../components/shared/field-wrapper";
import CityAsyncSelect from "../../../components/shared/city-async-select";
import SearchInput from "../../../components/shared/search-input";
import ClearFiltersButton from "../../../components/shared/clear-filters-btn";



type UsersFilterBarProps = {
    filters: UsersFilters;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: UsersFilters["status"]) => void;
    onRoleChange: (value: UsersFilters["role"]) => void;
    onCityChange: (value: string) => void;
    onSortByChange: (value: UsersFilters["sortBy"]) => void;
    onSortOrderChange: (value: UsersFilters["sortOrder"]) => void;
    onClearFilters: () => void;
};

const UsersFilterBar = (
    {
        filters,
        onSearchChange,
        onStatusChange,
        onRoleChange,
        onCityChange,
        onSortByChange,
        onSortOrderChange,
        onClearFilters,
    }: UsersFilterBarProps) => {




    return (
        <section className={classes.filterBar}>

            <div className={classes.grid}>

                <FieldWrapper label="البحث">
                    <SearchInput
                        value={filters.search}
                        onChange={onSearchChange}
                        placeholder="ابحث بالاسم أو الهاتف أو الإيميل" />
                </FieldWrapper>

                <FieldWrapper label="الحالة">
                    <AppSelect<UsersFilters["status"]>
                        options={userStatusOptions}
                        value={filters.status}
                        onChange={onStatusChange} />
                </FieldWrapper>

                <FieldWrapper label="الدور">
                    <AppSelect<UsersFilters["role"]>
                        options={userRoleOptions}
                        value={filters.role}
                        onChange={onRoleChange} />
                </FieldWrapper>

                <FieldWrapper label="المدينة">
                    <CityAsyncSelect
                        value={filters.cityId}
                        onChange={onCityChange} />
                </FieldWrapper>

                <FieldWrapper label="الترتيب حسب">
                    <AppSelect<UsersFilters["sortBy"]>
                        options={userSortByOptions}
                        value={filters.sortBy}
                        onChange={onSortByChange} />
                </FieldWrapper>

                <FieldWrapper label="اتجاه الترتيب">
                    <AppSelect<UsersFilters["sortOrder"]>
                        options={userSortOrderOptions}
                        value={filters.sortOrder}
                        onChange={onSortOrderChange} />
                </FieldWrapper>

            </div>

            <div className={classes.actions}>
                <ClearFiltersButton
                    onClick={onClearFilters} />
            </div>

        </section >
    );
};
export default UsersFilterBar;