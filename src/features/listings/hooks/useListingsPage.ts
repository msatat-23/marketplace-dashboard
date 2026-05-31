import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    getListingsRequest,
    getListingsSummaryRequest,
} from "../api/listings.api";
import type {
    ListingsFilters,
    ListingsPageData,
} from "../types/listings.types";

const DEFAULT_FILTERS: ListingsFilters = {
    search: "",
    status: "ALL",
    sellerType: "ALL",
    sortBy: "createdAt",
    sortOrder: "desc",
};

export const useListingsPage = () => {
    const [filters, setFilters] = useState<ListingsFilters>(DEFAULT_FILTERS);
    const [page, setPage] = useState(1);

    const listingsQuery = useQuery({
        queryKey: ["admin-listings", filters, page],
        queryFn: async () => {
            const res = await getListingsRequest({
                filters,
                page,
                limit: 10,
            });
            return res.data.data;
        },
    });

    const summaryQuery = useQuery({
        queryKey: ["admin-listings-summary"],
        queryFn: async () => {
            const res = await getListingsSummaryRequest();
            return res.data.data;
        },
    });

    const data: ListingsPageData = useMemo(() => {
        return {
            listings: listingsQuery.data?.items ?? [],
            pagination: listingsQuery.data?.pagination ?? {
                page: 1,
                limit: 10,
                total: 0,
                totalPages: 0,
            },
            summary: summaryQuery.data ?? {
                totalListings: 0,
                pendingListings: 0,
                publishedListings: 0,
                rejectedListings: 0,
                soldOutListings: 0,
                userListings: 0,
                storeListings: 0,
            },
        };
    }, [listingsQuery.data, summaryQuery.data]);

    const updateSearch = useCallback((value: string) => {
        setPage(1);
        setFilters((prev) => ({
            ...prev,
            search: value,
        }));
    }, []);

    const updateStatus = (value: ListingsFilters["status"]) => {
        setPage(1);
        setFilters((prev) => ({
            ...prev,
            status: value,
        }));
    };

    const updateSellerType = (value: ListingsFilters["sellerType"]) => {
        setPage(1);
        setFilters((prev) => ({
            ...prev,
            sellerType: value,
        }));
    };

    const updateSortBy = (value: ListingsFilters["sortBy"]) => {
        setPage(1);
        setFilters((prev) => ({
            ...prev,
            sortBy: value,
        }));
    };

    const updateSortOrder = (value: ListingsFilters["sortOrder"]) => {
        setPage(1);
        setFilters((prev) => ({
            ...prev,
            sortOrder: value,
        }));
    };

    const clearFilters = () => {
        setPage(1);
        setFilters(DEFAULT_FILTERS);
    };

    const refetchPage = async () => {
        await Promise.all([
            listingsQuery.refetch(),
            summaryQuery.refetch(),
        ]);
    };

    return {
        data,
        filters,
        loadingListings: listingsQuery.isFetching,
        loadingListingsSummary: summaryQuery.isFetching,
        error:
            listingsQuery.error
                ? handleBackendError(listingsQuery.error)
                : summaryQuery.error
                    ? handleBackendError(summaryQuery.error)
                    : null,
        setPage,
        updateSearch,
        updateStatus,
        updateSellerType,
        updateSortBy,
        updateSortOrder,
        clearFilters,
        refetchPage,
    };
};