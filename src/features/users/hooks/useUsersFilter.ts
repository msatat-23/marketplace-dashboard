import { useCallback, useState, type Dispatch, type SetStateAction } from "react";
import type {
    UsersFilters,
    UseUsersFiltersReturn
} from "../types/users.types";

type SetPageType = Dispatch<SetStateAction<number>>;

type UseUsersFilterProps = {
    initialFilters: UsersFilters,
    setPage: SetPageType
};

export const useUsersFilters =
    ({ initialFilters, setPage }: UseUsersFilterProps):
        UseUsersFiltersReturn => {

        const [filters, setFilters] =
            useState<UsersFilters>(initialFilters);


        const updateSearch = useCallback((value: string) => {
            setPage(1);
            setFilters(prev => ({ ...prev, search: value }));
        }, [setPage]);

        const updateStatus = (value: UsersFilters["status"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, status: value }));
        };

        const updateRole = (value: UsersFilters["role"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, role: value }));
        };

        const updateCity = (value: string) => {
            setPage(1);
            setFilters(prev => ({ ...prev, cityId: value }));
        };

        const updateSortBy = (value: UsersFilters["sortBy"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, sortBy: value }));
        };

        const updateSortOrder = (value: UsersFilters["sortOrder"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, sortOrder: value }));
        };

        const clearFilters = () => setFilters(initialFilters);

        return {
            filters,
            updateSearch,
            updateStatus,
            updateRole,
            updateCity,
            updateSortBy,
            updateSortOrder,
            clearFilters,
            setFilters,
        };
    };