// hooks/useCategoryAttributeOptionsPage.ts

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { useCategoryAttributeOptionsFilters } from "./useCategoryAttributeOptionsFilters";
import { initialFilters } from "../constants/category-attribute-options-initial-filters";
import {
    getCategoryAttributeOptionsListRequest,
    getCategoryAttributeOptionsSummaryRequest,
} from "../api/category-attribute-options.api";
import type { CategoryAttributeOptionsSummary } from "../types/category-attribute-options.types";
import type { PaginationMeta } from "../../../app/types/paginationTypes";

const DEFAULT_LIMIT = 10;

const emptySummary: CategoryAttributeOptionsSummary = {
    totalOptions: 0,
    activeOptions: 0,
};

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const useCategoryAttributeOptionsPage = (attributeId: string) => {
    const [page, setPage] = useState(1);

    const {
        filters,
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters: clearOptionFilters,
    } = useCategoryAttributeOptionsFilters({ initialFilters, setPage });

    const {
        data: optionsData,
        isFetching: loadingOptions,
        error: optionsError,
        refetch: refetchOptions,
    } = useQuery({
        queryKey: ["category-attribute-options", attributeId, page, filters],
        queryFn: async () => {
            const res = await getCategoryAttributeOptionsListRequest({
                attributeId,
                page,
                limit: DEFAULT_LIMIT,
                filters,
            });
            return res.data;
        },
        enabled: Boolean(attributeId),
    });

    const {
        data: summaryData,
        isFetching: loadingSummary,
        error: summaryError,
        refetch: refetchSummary,
    } = useQuery({
        queryKey: ["category-attribute-options-summary", attributeId],
        queryFn: async () => {
            const res = await getCategoryAttributeOptionsSummaryRequest({ attributeId });
            return res.data;
        },
        enabled: Boolean(attributeId),
    });

    const refetchPage = async () => {
        await Promise.all([refetchOptions(), refetchSummary()]);
    };

    const clearFilters = () => {
        clearOptionFilters();
        setPage(1);
    };

    return {
        data: {
            attribute: optionsData?.attribute ?? summaryData?.attribute ?? null,
            options: optionsData?.items ?? [],
            pagination: optionsData?.pagination ?? initialPagination,
            summary: summaryData?.summary ?? emptySummary,
        },
        filters,
        loadingOptions,
        loadingSummary,
        error:
            optionsError || summaryError
                ? handleBackendError(optionsError || summaryError)
                : null,
        page,
        setPage,
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetchPage,
    };
};