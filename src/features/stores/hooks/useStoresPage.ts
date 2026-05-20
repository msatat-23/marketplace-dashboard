import { useEffect, useMemo, useState } from "react";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { initialFilters } from "../constants/stores-initial-filters";
import { getStoresListRequest, getStoresSummaryRequest } from "../api/stores.api";
import { useStoresFilters } from "./useStoresFilters";
import type { StoreListItem, StoresSummary } from "../types/stores.types";

const DEFAULT_LIMIT = 10;

const initialSummary: StoresSummary = {
    totalStores: 0,
    activeStores: 0,
    pendingStores: 0,
    suspendedStores: 0,
    verifiedStores: 0,
};

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const useStoresPage = () => {
    const [page, setPage] = useState<number>(1);

    const {
        filters,
        updateSearch,
        updateStatus,
        updateCity,
        updateIsVerified,
        updateSortBy,
        updateSortOrder,
        clearFilters: clearStoresFilters,
    } = useStoresFilters({
        initialFilters,
        setPage,
    });

    const [stores, setStores] = useState<StoreListItem[]>([]);
    const [summary, setSummary] = useState<StoresSummary>(initialSummary);
    const [pagination, setPagination] =
        useState<PaginationMeta>(initialPagination);

    const [loadingSummary, setLoadingSummary] = useState<boolean>(true);
    const [loadingStores, setLoadingStores] = useState<boolean>(true);

    const [error, setError] = useState<string | null>(null);

    const fetchSummary = async () => {
        const result = await getStoresSummaryRequest();
        return result.data;
    };

    const fetchStores = async () => {
        const result = await getStoresListRequest({
            page,
            limit: pagination.limit,
            filters,
        });

        return result.data;
    };

    useEffect(() => {
        let isMounted = true;

        const runSummary = async () => {
            try {
                if (isMounted) {
                    setLoadingSummary(true);
                }

                const summaryResult = await fetchSummary();

                if (isMounted) {
                    setSummary(summaryResult);
                }
            } catch (err) {
                const message = handleBackendError(err);

                if (isMounted) {
                    setError(message);
                }
            } finally {
                if (isMounted) {
                    setLoadingSummary(false);
                }
            }
        };

        void runSummary();

        return () => {
            isMounted = false;
        };
    }, []);

    useEffect(() => {
        let isMounted = true;

        const runStores = async () => {
            try {
                if (isMounted) {
                    setLoadingStores(true);
                    setError(null);
                }

                const storesResult = await fetchStores();

                if (isMounted) {
                    setStores(storesResult.items);
                    setPagination(storesResult.pagination);
                }
            } catch (err) {
                const message = handleBackendError(err);

                if (isMounted) {
                    setError(message);
                }
            } finally {
                if (isMounted) {
                    setLoadingStores(false);
                }
            }
        };

        void runStores();

        return () => {
            isMounted = false;
        };
    }, [
        page,
        filters.search,
        filters.status,
        filters.cityId,
        filters.isVerified,
        filters.sortBy,
        filters.sortOrder,
    ]);

    const refetch = async () => {
        try {
            setLoadingSummary(true);
            setLoadingStores(true);
            setError(null);

            const [summaryResult, storesResult] = await Promise.all([
                fetchSummary(),
                fetchStores(),
            ]);

            setSummary(summaryResult);
            setStores(storesResult.items);
            setPagination(storesResult.pagination);
        } catch (err) {
            const message = handleBackendError(err);
            setError(message);
        } finally {
            setLoadingSummary(false);
            setLoadingStores(false);
        }
    };

    const clearFilters = () => {
        clearStoresFilters();
        setPage(1);
    };

    const data = useMemo(
        () => ({
            summary,
            stores,
            pagination,
        }),
        [summary, stores, pagination]
    );

    return {
        data,
        filters,
        loadingSummary,
        loadingStores,
        error,
        page,
        setPage,
        updateSearch,
        updateStatus,
        updateCity,
        updateIsVerified,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetch,
    };
};