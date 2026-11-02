import type { GetCategoryAttributeOptionsListRequestParams } from "../types/category-attribute-options.api.types";

export const buildCategoryAttributeOptionsQueryParams = ({
    page,
    limit,
    filters,
}: GetCategoryAttributeOptionsListRequestParams) => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.search.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.isActive !== "ALL") {
        params.set("isActive", filters.isActive);
    }

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
};