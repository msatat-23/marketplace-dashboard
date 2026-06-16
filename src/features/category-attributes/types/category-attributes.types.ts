import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type CategoryAttributeDataType =
    | "TEXT"
    | "LONG_TEXT"
    | "NUMBER"
    | "BOOLEAN"
    | "DATE"
    | "SELECT"
    | "MULTI_SELECT"
    | "REFERENCE";

export type CategoryAttributeReferenceSource =
    | "GOVERNORATE"
    | "CITY"
    | "REGION"
    | "CATEGORY"
    | "STORE_CATEGORY"
    | "CAR_MODEL";

export type CategoryAttributeListItem = {
    id: string;
    categoryId: string | null;
    name: string;
    dataType: CategoryAttributeDataType;
    referenceSource: CategoryAttributeReferenceSource | null;
    dependsOnAttrId: string | null;
    dependsOnAttrName: string | null;
    unit: string | null;
    isRequired: boolean;
    isFilterable: boolean;
    isSortable: boolean;
    showInCard: boolean;
    sortOrder: number;
    isActive: boolean;
    createdAt: string;
    optionsCount: number;
};

export type CategoryAttributesSummary = {
    totalAttributes: number;
    activeAttributes: number;
    requiredAttributes: number;
    filterableAttributes: number;
};

export type CategoryAttributesCategoryInfo = {
    id: string;
    name: string;
    isActive: boolean;
};

export type CategoryAttributesSortBy = "name" | "sortOrder" | "createdAt";

export type CategoryAttributesFilters = {
    search: string;
    dataType: "ALL" | CategoryAttributeDataType;
    isActive: "ALL" | "true" | "false";
    isRequired: "ALL" | "true" | "false";
    isFilterable: "ALL" | "true" | "false";
    isSortable: "ALL" | "true" | "false";
    showInCard: "ALL" | "true" | "false";
    sortBy: CategoryAttributesSortBy;
    sortOrder: SortOrder;
};

export type CategoryAttributeModalTypes = "create" | "edit";

export type CategoryAttributeFormProperties =
    | "name"
    | "dataType"
    | "referenceSource"
    | "dependsOnAttrId"
    | "unit"
    | "sortOrder";

export type CategoryAttributesPageData = {
    category: CategoryAttributesCategoryInfo | null;
    summary: CategoryAttributesSummary;
    attributes: CategoryAttributeListItem[];
    pagination: PaginationMeta;
};