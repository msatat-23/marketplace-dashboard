import type { AppOption } from "../../../app/types/filtersTypes";
import type { CategoriesFilters } from "../types/categories.types";

export const categoriesParentFilterOptions: AppOption<CategoriesFilters["parentFilter"]>[] =
    [
        { label: "الكل", value: "ALL" },
        { label: "تصنيفات رئيسية", value: "ROOT" },
        { label: "تصنيفات فرعية", value: "CHILD" },
    ];

export const categoriesActiveOptions: AppOption<CategoriesFilters["isActive"]>[] =
    [
        { label: "الكل", value: "ALL" },
        { label: "نشط", value: "true" },
        { label: "غير نشط", value: "false" },
    ];

export const categoriesShowOnHomeOptions: AppOption<CategoriesFilters["showOnHome"]>[] =
    [
        { label: "الكل", value: "ALL" },
        { label: "ظاهر في الرئيسية", value: "true" },
        { label: "غير ظاهر في الرئيسية", value: "false" },
    ];

export const categoriesSortByOptions: AppOption<CategoriesFilters["sortBy"]>[] =
    [
        { label: "الترتيب", value: "sortOrder" },
        { label: "الاسم", value: "name" },
        { label: "تاريخ الإنشاء", value: "createdAt" },
    ];

export const categoriesSortOrderOptions: AppOption<CategoriesFilters["sortOrder"]>[] =
    [
        { label: "تصاعدي", value: "asc" },
        { label: "تنازلي", value: "desc" },
    ];