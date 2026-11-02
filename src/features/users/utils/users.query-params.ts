import type { GetUsersRequestParams } from "../types/users.api.types";

export const buildUsersQueryParams = ({
    page,
    limit,
    filters,
}: GetUsersRequestParams) => {

    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.search.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.status !== "ALL") {
        params.set("status", filters.status);
    }

    if (filters.role !== "ALL") {
        params.set("role", filters.role);
    }

    if (filters.cityId.trim()) {
        params.set("cityId", filters.cityId);
    }

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
    
};