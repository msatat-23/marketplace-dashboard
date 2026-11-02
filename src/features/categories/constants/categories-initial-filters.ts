import type { CategoriesFilters } from "../types/categories.types";

export const initialFilters: CategoriesFilters = {
    search: "",
    parentFilter: "ALL",
    parentId: "",
    isActive: "ALL",
    showOnHome: "ALL",
    sortBy: "sortOrder",
    sortOrder: "asc",
};