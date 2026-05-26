import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type CategoryAttributeOptionListItem = {
    id: string;
    attributeId: string;
    value: string;
    sortOrder: number;
    isActive: boolean;
    createdAt: string;
};

export type CategoryAttributeOptionsAttributeInfo = {
    id: string;
    name: string;
    dataType: "SELECT" | "MULTI_SELECT";
};

export type CategoryAttributeOptionsSummary = {
    totalOptions: number;
    activeOptions: number;
};

export type CategoryAttributeOptionsSortBy = "value" | "sortOrder" | "createdAt";

export type CategoryAttributeOptionsFilters = {
    search: string;
    isActive: "ALL" | "true" | "false";
    sortBy: CategoryAttributeOptionsSortBy;
    sortOrder: SortOrder;
};

export type CategoryAttributeOptionsPageData = {
    attribute: CategoryAttributeOptionsAttributeInfo | null;
    summary: CategoryAttributeOptionsSummary;
    options: CategoryAttributeOptionListItem[];
    pagination: PaginationMeta;
};