import type { CategoryAttributesFilters } from "../types/category-attributes.types";

export const initialFilters: CategoryAttributesFilters = {
    search: "",
    dataType: "ALL",
    isActive: "ALL",
    isRequired: "ALL",
    isFilterable: "ALL",
    isSortable: "ALL",
    showInCard: "ALL",
    sortBy: "sortOrder",
    sortOrder: "asc",
};