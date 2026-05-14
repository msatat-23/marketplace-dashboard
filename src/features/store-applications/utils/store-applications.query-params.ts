import type { GetStoreApplicationsRequestParams }
    from "../types/store-applications.api.types";

export const buildStoreApplicationsQueryParams = ({
    page,
    limit,
    filters,
}: GetStoreApplicationsRequestParams) => {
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

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
};