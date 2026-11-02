import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    CategoryAttributeListItem,
    CategoryAttributesCategoryInfo,
    CategoryAttributesFilters,
    CategoryAttributesSummary,
} from "./category-attributes.types";

export type GetCategoryAttributesListRequestParams = {
    categoryId: string;
    page: number;
    limit: number;
    filters: CategoryAttributesFilters;
};

export type GetCategoryAttributesListApiResponse = {
    success: boolean;
    data: {
        category: CategoryAttributesCategoryInfo;
        items: CategoryAttributeListItem[];
        pagination: PaginationMeta;
    };
};

export type GetCategoryAttributesSummaryRequestParams = {
    categoryId: string;
};

export type GetCategoryAttributesSummaryApiResponse = {
    success: boolean;
    data: {
        category: CategoryAttributesCategoryInfo;
        summary: CategoryAttributesSummary;
    };
};