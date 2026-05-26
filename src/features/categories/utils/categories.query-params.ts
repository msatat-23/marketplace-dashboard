import type { GetCategoriesListRequestParams } from "../types/categories.api.types";

export const buildCategoriesQueryParams = ({
    page,
    limit,
    filters,
}: GetCategoriesListRequestParams) => {


    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.search.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.parentFilter !== "ALL") {
        params.set("parentFilter", filters.parentFilter);
    }

    if (filters.parentId.trim()) {
        params.set("parentId", filters.parentId);
    }

    if (filters.isActive !== "ALL") {
        params.set("isActive", filters.isActive);
    }

    if (filters.showOnHome !== "ALL") {
        params.set("showOnHome", filters.showOnHome);
    }

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
};