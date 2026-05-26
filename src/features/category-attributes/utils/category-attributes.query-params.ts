import type { GetCategoryAttributesListRequestParams } from "../types/category-attributes.api.types";

export const buildCategoryAttributesQueryParams = ({
    page,
    limit,
    filters,
}: GetCategoryAttributesListRequestParams) => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (filters.search.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.dataType !== "ALL") {
        params.set("dataType", filters.dataType);
    }

    if (filters.isActive !== "ALL") {
        params.set("isActive", filters.isActive);
    }

    if (filters.isRequired !== "ALL") {
        params.set("isRequired", filters.isRequired);
    }

    if (filters.isFilterable !== "ALL") {
        params.set("isFilterable", filters.isFilterable);
    }

    if (filters.isSortable !== "ALL") {
        params.set("isSortable", filters.isSortable);
    }

    if (filters.showInCard !== "ALL") {
        params.set("showInCard", filters.showInCard);
    }

    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);

    return params.toString();
};