import { useCallback, useState } from "react";
import type {
    StoreApplicationsFilters,
    useStoreApplicationsFilterReturn
} from "../types/store-applications.types";


type UseStoreApplicationsFiltersProps = {
    initialFilters: StoreApplicationsFilters;
    setPage: (page: number) => void;
}


export const useStoreApplicationsFilters =
    ({ initialFilters, setPage }: UseStoreApplicationsFiltersProps): useStoreApplicationsFilterReturn => {


        const [filters, setFilters] =
            useState<StoreApplicationsFilters>(initialFilters);


        const updateSearch = useCallback((value: string) => {
            setPage(1);
            setFilters(prev => ({ ...prev, search: value }));
        }, [setPage]);

        const updateStatus = (value: StoreApplicationsFilters["status"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, status: value }));
        };

        const updateCity = (value: string) => {
            setPage(1);
            setFilters(prev => ({ ...prev, cityId: value }));
        };

        const updateSortBy = (value: StoreApplicationsFilters["sortBy"]) => {
            setPage(1);
            setFilters(prev => ({ ...prev, sortBy: value }));
        };

        const updateSortOrder = (value: StoreApplicationsFilters["sortOrder"]) => {
            setPage(1);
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