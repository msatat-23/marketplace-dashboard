import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type CategoryListItem = {
    id: string;
    name: string;
    description: string;
    iconUrl: string;
    parentId: string | null;
    parentName: string | null;
    showOnHome: boolean;
    homeSortOrder: number;
    sortOrder: number;
    isActive: boolean;
    createdAt: string;
    childrenCount: number;
    attributesCount: number;
};

export type CategoriesSummary = {
    totalCategories: number;
    rootCategories: number;
    activeCategories: number;
    showOnHomeCategories: number;
};

export type CategoriesParentFilter = "ALL" | "ROOT" | "CHILD";

export type CategoriesSortBy = "name" | "createdAt" | "sortOrder";

export type CategoriesFilters = {
    search: string;
    parentFilter: CategoriesParentFilter;
    parentId: string;
    isActive: "ALL" | "true" | "false";
    showOnHome: "ALL" | "true" | "false";
    sortBy: CategoriesSortBy;
    sortOrder: SortOrder;
};

export type CategoriesPageData = {
    summary: CategoriesSummary;
    categories: CategoryListItem[];
    pagination: PaginationMeta;
};

export type CategoryModalTypes = "create" | "edit";

export type CategoryParentValue = "ROOT" | CategoryListItem["id"];