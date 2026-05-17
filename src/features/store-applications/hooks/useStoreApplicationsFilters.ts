import { useState } from "react";
import type {
    StoreApplicationsFilters,
    useStoreApplicationsFilterReturn
} from "../types/store-applications.types";


export const useStoreApplicationsFilters =
    (initialFilters: StoreApplicationsFilters): useStoreApplicationsFilterReturn => {


        const [filters, setFilters] =
            useState<StoreApplicationsFilters>(initialFilters);


        const updateSearch = (value: string) => {
            setFilters(prev => ({ ...prev, search: value }));
        };

        const updateStatus = (value: StoreApplicationsFilters["status"]) => {
            setFilters(prev => ({ ...prev, status: value }));
        };

        const updateCity = (value: string) => {
            setFilters(prev => ({ ...prev, cityId: value }));
        };

        const updateSortBy = (value: StoreApplicationsFilters["sortBy"]) => {
            setFilters(prev => ({ ...prev, sortBy: value }));
        };

        const updateSortOrder = (value: StoreApplicationsFilters["sortOrder"]) => {
            setFilters(prev => ({ ...prev, sortOrder: value }));
        };

        const clearFilters = () => setFilters(initialFilters);

        return {
            filters,
            updateSearch,
            updateStatus,
            updateCity,
            updateSortBy,
            updateSortOrder,
            clearFilters,
            setFilters,
        };
    };