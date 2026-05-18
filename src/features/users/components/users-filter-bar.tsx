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
import { useEffect, useState } from "react";
import { useDebounce } from "../../../app/hooks/useDebounce";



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
                        placeholder="ابحث بالاسم أو الهاتف أو الإيميل"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)} />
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
                    <input
                        type="text"
                        className={classes.input}
                        placeholder="city id أو selector لاحقًا"
                        value={filters.cityId}
                        onChange={(e) => onCityChange(e.target.value)} />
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
                <button
                    type="button"
                    className={classes.clearButton}
                    onClick={onClearFilters} >
                    مسح الفلاتر
                </button>
            </div>

        </section >
    );
};
export default UsersFilterBar;