import type { GetStoresListRequestParams } from "../types/stores.api.types";

export const buildStoresQueryParams = ({
    page,
    limit,
    filters,
}: GetStoresListRequestParams) => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.search.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.status !== "ALL") {
        params.set("status", filters.status);
    }

    if (filters.cityId.trim()) {
        params.set("cityId", filters.cityId);
    }

    if (filters.isVerified !== "ALL") {
        params.set("isVerified", filters.isVerified);
    }

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
};