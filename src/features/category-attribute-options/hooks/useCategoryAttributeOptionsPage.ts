import { useEffect, useMemo, useState } from "react";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { initialFilters } from "../constants/category-attribute-options-initial-filters";
import {
    getCategoryAttributeOptionsListRequest,
    getCategoryAttributeOptionsSummaryRequest,
} from "../api/category-attribute-options.api";
import { useCategoryAttributeOptionsFilters } from "./useCategoryAttributeOptionsFilters";
import type {
    CategoryAttributeOptionListItem,
    CategoryAttributeOptionsAttributeInfo,
    CategoryAttributeOptionsSummary,
} from "../types/category-attribute-options.types";

const DEFAULT_LIMIT = 10;

const initialSummary: CategoryAttributeOptionsSummary = {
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
    } = useCategoryAttributeOptionsFilters({
        initialFilters,
        setPage,
    });

    const [attribute, setAttribute] =
        useState<CategoryAttributeOptionsAttributeInfo | null>(null);
    const [options, setOptions] = useState<CategoryAttributeOptionListItem[]>([]);
    const [summary, setSummary] =
        useState<CategoryAttributeOptionsSummary>(initialSummary);
    const [pagination, setPagination] =
        useState<PaginationMeta>(initialPagination);

    const [loadingOptions, setLoadingOptions] = useState(true);
    const [loadingSummary, setLoadingSummary] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSummary = async () => {
        const result = await getCategoryAttributeOptionsSummaryRequest({
            attributeId,
        });

        return result.data;
    };

    const fetchOptions = async () => {
        const result = await getCategoryAttributeOptionsListRequest({
            attributeId,
            page,
            limit: pagination.limit,
            filters,
        });

        return result.data;
    };

    useEffect(() => {
        if (!attributeId) return;

        let isMounted = true;

        const runSummary = async () => {
            try {
                if (isMounted) setLoadingSummary(true);

                const summaryResult = await fetchSummary();

                if (isMounted) {
                    setAttribute(summaryResult.attribute);
                    setSummary(summaryResult.summary);
                }
            } catch (err) {
                if (isMounted) {
                    setError(handleBackendError(err));
                }
            } finally {
                if (isMounted) setLoadingSummary(false);
            }
        };

        void runSummary();

        return () => {
            isMounted = false;
        };
    }, [attributeId]);

    useEffect(() => {
        if (!attributeId) return;


        const runOptions = async () => {
            try {

                setLoadingOptions(true);
                setError(null);


                const optionsResult = await fetchOptions();


                setAttribute(optionsResult.attribute);
                setOptions(optionsResult.items);
                setPagination(optionsResult.pagination);

            } catch (err) {

                setError(handleBackendError(err));

            } finally {
                setLoadingOptions(false);
            }
        };

        void runOptions();


    }, [
        attributeId,
        page,
        filters.search,
        filters.isActive,
        filters.sortBy,
        filters.sortOrder,
    ]);

    const refetch = async () => {
        try {
            setLoadingSummary(true);
            setLoadingOptions(true);
            setError(null);

            const [summaryResult, optionsResult] = await Promise.all([
                fetchSummary(),
                fetchOptions(),
            ]);

            setAttribute(summaryResult.attribute);
            setSummary(summaryResult.summary);
            setOptions(optionsResult.items);
            setPagination(optionsResult.pagination);
        } catch (err) {
            setError(handleBackendError(err));
        } finally {
            setLoadingSummary(false);
            setLoadingOptions(false);
        }
    };

    const clearFilters = () => {
        clearOptionFilters();
        setPage(1);
    };

    const data = useMemo(
        () => ({
            attribute,
            options,
            summary,
            pagination,
        }),
        [attribute, options, summary, pagination]
    );

    return {
        data,
        filters,
        loadingOptions,
        loadingSummary,
        error,
        setPage,
        updateSearch,
        updateIsActive,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetch,
    };
};