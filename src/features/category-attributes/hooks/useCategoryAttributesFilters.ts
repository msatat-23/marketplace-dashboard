import { useCallback, useState } from "react";
import type { CategoryAttributesFilters } from "../types/category-attributes.types";

type UseCategoryAttributesFiltersParams = {
    initialFilters: CategoryAttributesFilters;
    setPage: (page: number) => void;
};

export const useCategoryAttributesFilters = ({
    initialFilters,
    setPage,
}: UseCategoryAttributesFiltersParams) => {
    const [filters, setFilters] =
        useState<CategoryAttributesFilters>(initialFilters);

    const updateSearch = useCallback((value: string) => {
        setFilters((prev) => ({
            ...prev,
            search: value,
        }));
        setPage(1);
    }, [setPage]);

    const updateDataType = (value: CategoryAttributesFilters["dataType"]) => {
        setFilters((prev) => ({
            ...prev,
            dataType: value,
        }));
        setPage(1);
    };

    const updateIsActive = (value: CategoryAttributesFilters["isActive"]) => {
        setFilters((prev) => ({
            ...prev,
            isActive: value,
        }));
        setPage(1);
    };

    const updateIsRequired = (
        value: CategoryAttributesFilters["isRequired"]
    ) => {
        setFilters((prev) => ({
            ...prev,
            isRequired: value,
        }));
        setPage(1);
    };

    const updateIsFilterable = (
        value: CategoryAttributesFilters["isFilterable"]
    ) => {
        setFilters((prev) => ({
            ...prev,
            isFilterable: value,
        }));
        setPage(1);
    };

    const updateIsSortable = (
        value: CategoryAttributesFilters["isSortable"]
    ) => {
        setFilters((prev) => ({
            ...prev,
            isSortable: value,
        }));
        setPage(1);
    };

    const updateShowInCard = (
        value: CategoryAttributesFilters["showInCard"]
    ) => {
        setFilters((prev) => ({
            ...prev,
            showInCard: value,
        }));
        setPage(1);
    };

    const updateSortBy = (value: CategoryAttributesFilters["sortBy"]) => {
        setFilters((prev) => ({
            ...prev,
            sortBy: value,
        }));
        setPage(1);
    };

    const updateSortOrder = (
        value: CategoryAttributesFilters["sortOrder"]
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
        updateDataType,
        updateIsActive,
        updateIsRequired,
        updateIsFilterable,
        updateIsSortable,
        updateShowInCard,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    };
};