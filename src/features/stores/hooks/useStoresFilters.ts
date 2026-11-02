import { useCallback, useState } from "react";
import type { StoresFilters } from "../types/stores.types";

type UseStoresFiltersParams = {
    initialFilters: StoresFilters;
    setPage: (page: number) => void;
};

export const useStoresFilters = ({
    initialFilters,
    setPage,
}: UseStoresFiltersParams) => {
    const [filters, setFilters] = useState<StoresFilters>(initialFilters);

    const updateSearch = useCallback((value: string) => {
        setFilters((prev) => ({
            ...prev,
            search: value,
        }));
        setPage(1);
    }, [setPage]);

    const updateStatus = (value: StoresFilters["status"]) => {
        setFilters((prev) => ({
            ...prev,
            status: value,
        }));
        setPage(1);
    };

    const updateCity = (value: string) => {
        setFilters((prev) => ({
            ...prev,
            cityId: value,
        }));
        setPage(1);
    };

    const updateIsVerified = (value: StoresFilters["isVerified"]) => {
        setFilters((prev) => ({
            ...prev,
            isVerified: value,
        }));
        setPage(1);
    };

    const updateSortBy = (value: StoresFilters["sortBy"]) => {
        setFilters((prev) => ({
            ...prev,
            sortBy: value,
        }));
        setPage(1);
    };

    const updateSortOrder = (value: StoresFilters["sortOrder"]) => {
        setFilters((prev) => ({
            ...prev,
            sortOrder: value,
        }));
        setPage(1);
    };

    const clearFilters = () => {
        setFilters(initialFilters);
        setPage(1);
    };

    return {
        filters,
        setFilters,
        updateSearch,
        updateStatus,
        updateCity,
        updateIsVerified,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    };
};