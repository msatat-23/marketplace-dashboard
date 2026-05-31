import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { useCategoryAttributesFilters } from "./useCategoryAttributesFilters";
import { initialFilters } from "../constants/category-attributes-initial-filters";
import {
    emptySummary,
    initialPagination,
} from "../constants/category-attributes-initials";
import {
    getCategoryAttributesListRequest,
    getCategoryAttributesSummaryRequest,
} from "../api/category-attributes.api";

const DEFAULT_LIMIT = 10;

export const useCategoryAttributesPage = (categoryId: string) => {
    const [page, setPage] = useState(1);

    const {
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
    } = useCategoryAttributesFilters({
        initialFilters,
        setPage,
    });

    const {
        data: attributesData,
        isFetching: loadingAttributes,
        error: attributesError,
        refetch: refetchAttributes,
    } = useQuery({
        queryKey: ["category-attributes", categoryId, page, filters],
        queryFn: async () => {
            const res = await getCategoryAttributesListRequest({
                categoryId,
                page,
                limit: DEFAULT_LIMIT,
                filters,
            });

            return res.data;
        },
        enabled: Boolean(categoryId),
    });

    const {
        data: summaryData,
        isFetching: loadingSummary,
        error: summaryError,
        refetch: refetchSummary,
    } = useQuery({
        queryKey: ["category-attributes-summary", categoryId],
        queryFn: async () => {
            const res = await getCategoryAttributesSummaryRequest({
                categoryId,
            });

            return res.data;
        },
        enabled: Boolean(categoryId),
    });

    const refetchPage = async () => {
        await Promise.all([
            refetchAttributes(),
            refetchSummary(),
        ]);
    };

    const clearCategoryAttributesFilters = () => {
        clearFilters();
        setPage(1);
    };

    return {
        data: {
            category: attributesData?.category ?? summaryData?.category ?? null,
            attributes: attributesData?.items ?? [],
            pagination: attributesData?.pagination ?? initialPagination,
            summary: summaryData?.summary ?? emptySummary,
        },

        filters,

        loadingAttributes,
        loadingSummary,

        error:
            attributesError || summaryError
                ? handleBackendError(attributesError || summaryError)
                : null,

        page,
        setPage,

        updateSearch,
        updateDataType,
        updateIsActive,
        updateIsRequired,
        updateIsFilterable,
        updateIsSortable,
        updateShowInCard,
        updateSortBy,
        updateSortOrder,

        clearCategoryAttributesFilters,
        refetchPage,
    };
};