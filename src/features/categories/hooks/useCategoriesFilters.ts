import { useCallback, useState } from "react";
import type { CategoriesFilters } from "../types/categories.types";

type UseCategoriesFiltersParams = {
    initialFilters: CategoriesFilters;
    setPage: (page: number) => void;
};

export const useCategoriesFilters = ({
    initialFilters,
    setPage,
}: UseCategoriesFiltersParams) => {


    const [filters, setFilters] =
        useState<CategoriesFilters>(initialFilters);


    const updateSearch = useCallback((value: string) => {

        setFilters((prev) => ({
            ...prev,
            search: value,
        }));

        setPage(1);

    }, []);



    const updateParentFilter = (value: CategoriesFilters["parentFilter"]) => {

        setFilters((prev) => ({
            ...prev,
            parentFilter: value,
            ...(value === "ROOT" ? { parentId: "" } : {}),
        }));

        setPage(1);

    };

    const updateParentId = (value: string) => {

        setFilters((prev) => ({
            ...prev,
            parentId: value,
            ...(value ? { parentFilter: "CHILD" } : { parentFilter: "ALL" }),
        }));

        setPage(1);

    };

    const updateIsActive = (value: CategoriesFilters["isActive"]) => {

        setFilters((prev) => ({
            ...prev,
            isActive: value,
        }));

        setPage(1);

    };

    const updateShowOnHome = (value: CategoriesFilters["showOnHome"]) => {

        setFilters((prev) => ({
            ...prev,
            showOnHome: value,
        }));

        setPage(1);

    };

    const updateSortBy = (value: CategoriesFilters["sortBy"]) => {

        setFilters((prev) => ({
            ...prev,
            sortBy: value,
        }));

        setPage(1);

    };

    const updateSortOrder = (value: CategoriesFilters["sortOrder"]) => {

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
        updateParentFilter,
        updateParentId,
        updateIsActive,
        updateShowOnHome,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    };
};