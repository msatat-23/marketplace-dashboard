import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    CategoryAttributeListItem,
    CategoryAttributesCategoryInfo,
    CategoryAttributesFilters,
    CategoryAttributesSummary,
} from "./category-attributes.types";
import type {
    CreateCategoryAttributePayload,
    UpdateCategoryAttributePayload,
} from "./category-attributes.form.types";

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

export type CreateCategoryAttributeApiResponse = {
    success: boolean;
    message: string;
    data: CategoryAttributeListItem;
};

export type UpdateCategoryAttributeApiResponse = {
    success: boolean;
    message: string;
    data: CategoryAttributeListItem;
};

export type CreateCategoryAttributeRequestParams =
    CreateCategoryAttributePayload;

export type UpdateCategoryAttributeRequestParams = {
    id: string;
    payload: UpdateCategoryAttributePayload;
};