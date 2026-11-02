import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import type { PaginationMeta } from "../../../app/types/paginationTypes";
import { useStoreApplicationsFilters } from "./useStoreApplicationsFilters";
import { initialFilters } from "../constants/store-applications-initial-filters";
import {
    getStoreApplicationsListRequest,
    getStoreApplicationsSummaryRequest
} from "../api/store-applications.api";
import type { StoreApplicationsSummary } from "../types/store-applications.types";


const DEFAULT_LIMIT = 10;

const initialPagination: PaginationMeta = {
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    totalPages: 1,
};

export const useStoreApplications = () => {

    const [page, setPage] = useState(1);



    const {
        filters,
        updateSearch,
        updateStatus,
        updateCity,
        updateSortBy,
        updateSortOrder,
        clearFilters
    } = useStoreApplicationsFilters({ initialFilters, setPage });


    const {
        data: storeAppsData,
        isFetching: loadingStoreApps,
        error: storeAppsError,
        refetch: refetchStoreApps
    } = useQuery({

        queryKey: ["store-applications", page, filters],
        queryFn: async () => {
            const res = await getStoreApplicationsListRequest({
                page,
                limit: DEFAULT_LIMIT,
                filters,
            });
            return res.data;
        },

    });


    const {
        data: storeAppsSummaryData,
        isFetching: loadingStoreAppsSummary,
        error: storeAppsSummaryError,
        refetch: refetchStoreAppsSummary
    } = useQuery({

        queryKey: ["store-applications-summary"],
        queryFn: async () => {
            const res = await getStoreApplicationsSummaryRequest();
            return res.data;
        },

    });




    const refetchPage = async () => {
        await Promise.all([
            refetchStoreAppsSummary(),
            refetchStoreApps()
        ]);
    };

    const clearStoreApplicationsFilters = () => {
        clearFilters();
        setPage(1);
    };

    return {
        data: {
            storeApplications: storeAppsData?.items ?? [],
            pagination: storeAppsData?.pagination ?? initialPagination,
            summary: storeAppsSummaryData ?? ({} as StoreApplicationsSummary),
        },
        filters,
        loadingStoreApps,
        loadingStoreAppsSummary,
        error: (storeAppsError || storeAppsSummaryError)
            ? handleBackendError(storeAppsError || storeAppsSummaryError) : null,
        page,
        setPage,
        updateSearch,
        updateStatus,
        updateCity,
        updateSortBy,
        updateSortOrder,

        clearStoreApplicationsFilters,
        refetchPage,
    };
};













































































































