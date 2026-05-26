import { useCallback, useState } from "react";
import type { CategoryAttributeOptionsFilters } from "../types/category-attribute-options.types";

type UseCategoryAttributeOptionsFiltersParams = {
    initialFilters: CategoryAttributeOptionsFilters;
    setPage: (page: number) => void;
};

export const useCategoryAttributeOptionsFilters = ({
    initialFilters,
    setPage,
}: UseCategoryAttributeOptionsFiltersParams) => {
    const [filters, setFilters] =
        useState<CategoryAttributeOptionsFilters>(initialFilters);

    const updateSearch = useCallback((value: string) => {
        setFilters((prev) => ({
            ...prev,
            search: value,
        }));
        setPage(1);
    }, [setPage]);

    const updateIsActive = (value: CategoryAttributeOptionsFilters["isActive"]) => {
        setFilters((prev) => ({
            ...prev,
            isActive: value,
        }));
        setPage(1);
    };

    const updateSortBy = (value: CategoryAttributeOptionsFilters["sortBy"]) => {
        setFilters((prev) => ({
            ...prev,
            sortBy: value,
        }));
        setPage(1);
    };

    const updateSortOrder = (
        value: CategoryAttributeOptionsFilters["sortOrder"]
    ) => {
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
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    };
};