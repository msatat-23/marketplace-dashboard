import { useEffect, useMemo, useState } from "react";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { initialFilters } from "../constants/category-attributes-initial-filters";
import {
    getCategoryAttributesListRequest,
    getCategoryAttributesSummaryRequest,
} from "../api/category-attributes.api";
import { useCategoryAttributesFilters } from "./useCategoryAttributesFilters";
import type {
    CategoryAttributeListItem,
    CategoryAttributesCategoryInfo,
    CategoryAttributesSummary,
} from "../types/category-attributes.types";

const DEFAULT_LIMIT = 10;

const initialSummary: CategoryAttributesSummary = {
    totalAttributes: 0,
    activeAttributes: 0,
    requiredAttributes: 0,
    filterableAttributes: 0,
};

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const useCategoryAttributesPage = (categoryId: string) => {
    const [page, setPage] = useState<number>(1);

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
        clearFilters: clearCategoryAttributesFilters,
    } = useCategoryAttributesFilters({
        initialFilters,
        setPage,
    });

    const [category, setCategory] =
        useState<CategoryAttributesCategoryInfo | null>(null);
    const [attributes, setAttributes] = useState<CategoryAttributeListItem[]>([]);
    const [summary, setSummary] =
        useState<CategoryAttributesSummary>(initialSummary);
    const [pagination, setPagination] =
        useState<PaginationMeta>(initialPagination);

    const [loadingSummary, setLoadingSummary] = useState<boolean>(true);
    const [loadingAttributes, setLoadingAttributes] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSummary = async () => {
        const result = await getCategoryAttributesSummaryRequest({
            categoryId,
        });

        return result.data;
    };

    const fetchAttributes = async () => {
        const result = await getCategoryAttributesListRequest({
            categoryId,
            page,
            limit: pagination.limit,
            filters,
        });

        return result.data;
    };

    useEffect(() => {
        if (!categoryId) return;


        const runSummary = async () => {
            try {
                setLoadingSummary(true);


                const summaryResult = await fetchSummary();


                setCategory(summaryResult.category);
                setSummary(summaryResult.summary);

            } catch (err) {
                const message = handleBackendError(err);


                setError(message);

            } finally {

                setLoadingSummary(false);

            }
        };

        void runSummary();

    }, [categoryId]);

    useEffect(() => {
        if (!categoryId) return;

        let isMounted = true;

        const runAttributes = async () => {
            try {
                if (isMounted) {
                    setLoadingAttributes(true);
                    setError(null);
                }

                const attributesResult = await fetchAttributes();

                if (isMounted) {
                    setCategory(attributesResult.category);
                    setAttributes(attributesResult.items);
                    setPagination(attributesResult.pagination);
                }
            } catch (err) {
                const message = handleBackendError(err);

                if (isMounted) {
                    setError(message);
                }
            } finally {
                if (isMounted) {
                    setLoadingAttributes(false);
                }
            }
        };

        void runAttributes();

        return () => {
            isMounted = false;
        };
    }, [
        categoryId,
        page,
        filters.search,
        filters.dataType,
        filters.isActive,
        filters.isRequired,
        filters.isFilterable,
        filters.isSortable,
        filters.showInCard,
        filters.sortBy,
        filters.sortOrder,
    ]);

    const refetch = async () => {
        try {
            setLoadingSummary(true);
            setLoadingAttributes(true);
            setError(null);

            const [summaryResult, attributesResult] = await Promise.all([
                fetchSummary(),
                fetchAttributes(),
            ]);

            setCategory(summaryResult.category);
            setSummary(summaryResult.summary);
            setAttributes(attributesResult.items);
            setPagination(attributesResult.pagination);
        } catch (err) {
            const message = handleBackendError(err);
            setError(message);
        } finally {
            setLoadingSummary(false);
            setLoadingAttributes(false);
        }
    };

    const clearFilters = () => {
        clearCategoryAttributesFilters();
        setPage(1);
    };

    const data = useMemo(
        () => ({
            category,
            summary,
            attributes,
            pagination,
        }),
        [category, summary, attributes, pagination]
    );

    return {
        data,
        filters,
        loadingSummary,
        loadingAttributes,
        error,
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
        clearFilters,
        refetch,
    };
};