import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    CategoryAttributeOptionListItem,
    CategoryAttributeOptionsAttributeInfo,
    CategoryAttributeOptionsFilters,
    CategoryAttributeOptionsSummary,
} from "./category-attribute-options.types";

export type GetCategoryAttributeOptionsListRequestParams = {
    attributeId: string;
    page: number;
    limit: number;
    filters: CategoryAttributeOptionsFilters;
};

export type GetCategoryAttributeOptionsListApiResponse = {
    success: boolean;
    data: {
        attribute: CategoryAttributeOptionsAttributeInfo;
        items: CategoryAttributeOptionListItem[];
        pagination: PaginationMeta;
    };
};

export type GetCategoryAttributeOptionsSummaryRequestParams = {
    attributeId: string;
};

export type GetCategoryAttributeOptionsSummaryApiResponse = {
    success: boolean;
    data: {
        attribute: CategoryAttributeOptionsAttributeInfo;
        summary: CategoryAttributeOptionsSummary;
    };
};