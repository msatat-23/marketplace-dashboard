import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    CategoriesFilters,
    CategoriesSummary,
    CategoryListItem,
} from "./categories.types";
import type {
    CreateCategoryPayload,
    UpdateCategoryPayload,
} from "./categories.form.types";

export type GetCategoriesListRequestParams = {
    page: number;
    limit: number;
    filters: CategoriesFilters;
};

export type GetCategoriesListApiResponse = {
    success: boolean;
    data: {
        items: CategoryListItem[];
        pagination: PaginationMeta;
    };
};

export type GetCategoriesSummaryApiResponse = {
    success: boolean;
    data: CategoriesSummary;
};

export type CreateCategoryApiResponse = {
    success: boolean;
    message: string;
    data: CategoryListItem;
};

export type UpdateCategoryApiResponse = {
    success: boolean;
    message: string;
    data: CategoryListItem;
};

export type CreateCategoryRequestParams = CreateCategoryPayload;

export type UpdateCategoryRequestParams = {
    id: string;
    payload: UpdateCategoryPayload;
};