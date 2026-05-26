import type { AppOption } from "../../../app/types/filtersTypes";
import type { CategoryAttributeOptionsFilters } from "../types/category-attribute-options.types";

export const categoryAttributeOptionActiveOptions: AppOption<CategoryAttributeOptionsFilters["isActive"]>[] =
    [
        { label: "الكل", value: "ALL" },
        { label: "نشط", value: "true" },
        { label: "غير نشط", value: "false" },
    ];

export const categoryAttributeOptionSortByOptions: AppOption<CategoryAttributeOptionsFilters["sortBy"]>[] =
    [
        { label: "الترتيب", value: "sortOrder" },
        { label: "القيمة", value: "value" },
        { label: "تاريخ الإنشاء", value: "createdAt" },
    ];

export const categoryAttributeOptionSortOrderOptions: AppOption<CategoryAttributeOptionsFilters["sortOrder"]>[] =
    [
        { label: "تصاعدي", value: "asc" },
        { label: "تنازلي", value: "desc" },
    ];