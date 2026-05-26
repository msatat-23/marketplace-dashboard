import { apiClient } from "../../../services/api/apiClient";
import type { AppOption } from "../../../app/types/filtersTypes";

type SearchCategoriesRequestParams = {
    q?: string;
    limit?: number;
    excludeId?: string;
    onlyActive?: boolean;
};

type SearchCategoriesResponse = {
    success: boolean;
    data: {
        items: AppOption<string>[];
    };
};

export const searchCategoriesOptionsRequest = async ({
    q = "",
    limit = 20,
    excludeId,
    onlyActive,
}: SearchCategoriesRequestParams) => {

    const params = new URLSearchParams();

    if (q.trim()) {
        params.set("q", q.trim());
    }

    params.set("limit", String(limit));

    if (excludeId) {
        params.set("excludeId", excludeId);
    }

    if (typeof onlyActive === "boolean") {
        params.set("onlyActive", String(onlyActive));
    }

    const response = await apiClient.get<SearchCategoriesResponse>(
        `/admin/categories/options?${params.toString()}`
    );

    return response.data.data;
};