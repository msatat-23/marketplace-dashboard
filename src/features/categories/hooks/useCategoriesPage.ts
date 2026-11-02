import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { useCategoriesFilters } from "./useCategoriesFilters";
import { initialFilters } from "../constants/categories-initial-filters";
import {
    getCategoriesListRequest,
    getCategoriesSummaryRequest,
} from "../api/categories.api";
import type {
    CategoriesSummary,
} from "../types/categories.types";

const DEFAULT_LIMIT = 20;

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

const emptySummary: CategoriesSummary = {
    totalCategories: 0,
    rootCategories: 0,
    activeCategories: 0,
    showOnHomeCategories: 0,
};

export const useCategoriesPage = () => {

    const [page, setPage] = useState(1);

    const {
        filters,
        updateSearch,
        updateParentFilter,
        updateParentId,
        updateIsActive,
        updateShowOnHome,
        updateSortBy,
        updateSortOrder,
        clearFilters,
    } = useCategoriesFilters({
        initialFilters,
        setPage,
    });


    const {
        data: categoriesData,
        isFetching: loadingCategories,
        error: categoriesError,
        refetch: refetchCategories,
    } = useQuery({

        queryKey: ["categories", page, filters],

        queryFn: async () => {
            const res = await getCategoriesListRequest({
                page,
                limit: DEFAULT_LIMIT,
                filters,
            });

            return res.data;
        },
    });

    const {
        data: summary,
        isFetching: loadingSummary,
        error: summaryError,
        refetch: refetchSummary,
    } = useQuery({

        queryKey: ["categories-summary"],

        queryFn: async () => {
            const res = await getCategoriesSummaryRequest();
            return res.data;
        },
    });

    const refetchPage = async () => {
        await Promise.all([
            refetchCategories(),
            refetchSummary(),
        ]);
    };

    const clearCategoriesFilters = () => {
        clearFilters();
        setPage(1);
    };

    return {
        data: {
            categories: categoriesData?.items ?? [],
            pagination: categoriesData?.pagination ?? initialPagination,
            summary: summary ?? emptySummary,
        },

        filters,

        loadingCategories,
        loadingSummary,

        error:
            categoriesError || summaryError
                ? handleBackendError(categoriesError || summaryError)
                : null,

        page,
        setPage,

        updateSearch,
        updateParentFilter,
        updateParentId,
        updateIsActive,
        updateShowOnHome,
        updateSortBy,
        updateSortOrder,

        clearCategoriesFilters,
        refetchPage,
    };
};