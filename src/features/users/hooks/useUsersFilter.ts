import { useState } from "react";
import type { UsersFilters, UseUsersFiltersReturn } from "../types/users.types";


export const useUsersFilters =
    (initialFilters: UsersFilters): UseUsersFiltersReturn => {


        const [filters, setFilters] =
            useState<UsersFilters>(initialFilters);


        const updateSearch = (value: string) => {
            setFilters(prev => ({ ...prev, search: value }));
        };

        const updateStatus = (value: UsersFilters["status"]) => {
            setFilters(prev => ({ ...prev, status: value }));
        };

        const updateRole = (value: UsersFilters["role"]) => {
            setFilters(prev => ({ ...prev, role: value }));
        };

        const updateCity = (value: string) => {
            setFilters(prev => ({ ...prev, cityId: value }));
        };

        const updateSortBy = (value: UsersFilters["sortBy"]) => {
            setFilters(prev => ({ ...prev, sortBy: value }));
        };

        const updateSortOrder = (value: UsersFilters["sortOrder"]) => {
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