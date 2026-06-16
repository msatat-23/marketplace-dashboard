import type { AppOption } from "../../../app/types/filtersTypes";
import type {
    CategoryAttributeDataType,
    CategoryAttributeReferenceSource,
    CategoryAttributesFilters,
} from "../types/category-attributes.types";

export const categoryAttributeDataTypeOptions: AppOption<CategoryAttributesFilters["dataType"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "نص", value: "TEXT" },
    { label: "نص طويل", value: "LONG_TEXT" },
    { label: "رقم", value: "NUMBER" },
    { label: "صح / خطأ", value: "BOOLEAN" },
    { label: "تاريخ", value: "DATE" },
    { label: "اختيار واحد", value: "SELECT" },
    { label: "اختيارات متعددة", value: "MULTI_SELECT" },
    { label: "مرجع", value: "REFERENCE" },
];

export const categoryAttributeActiveOptions: AppOption<CategoryAttributesFilters["isActive"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "نشط", value: "true" },
    { label: "غير نشط", value: "false" },
];

export const categoryAttributeRequiredOptions: AppOption<CategoryAttributesFilters["isRequired"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "إجباري", value: "true" },
    { label: "غير إجباري", value: "false" },
];

export const categoryAttributeFilterableOptions: AppOption<CategoryAttributesFilters["isFilterable"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "قابل للتصفية", value: "true" },
    { label: "غير قابل للتصفية", value: "false" },
];

export const categoryAttributeSortableOptions: AppOption<CategoryAttributesFilters["isSortable"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "قابل للترتيب", value: "true" },
    { label: "غير قابل للترتيب", value: "false" },
];

export const categoryAttributeShowInCardOptions: AppOption<CategoryAttributesFilters["showInCard"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "ظاهر في البطاقة", value: "true" },
    { label: "غير ظاهر في البطاقة", value: "false" },
];

export const categoryAttributeSortByOptions: AppOption<CategoryAttributesFilters["sortBy"]>[] = [
    { label: "الترتيب", value: "sortOrder" },
    { label: "الاسم", value: "name" },
    { label: "تاريخ الإنشاء", value: "createdAt" },
];

export const categoryAttributeSortOrderOptions: AppOption<CategoryAttributesFilters["sortOrder"]>[] = [
    { label: "تصاعدي", value: "asc" },
    { label: "تنازلي", value: "desc" },
];

export const categoryAttributeDataTypeFormOptions: AppOption<CategoryAttributeDataType>[] = [
    { label: "نص", value: "TEXT" },
    { label: "نص طويل", value: "LONG_TEXT" },
    { label: "رقم", value: "NUMBER" },
    { label: "صح / خطأ", value: "BOOLEAN" },
    { label: "تاريخ", value: "DATE" },
    { label: "اختيار واحد", value: "SELECT" },
    { label: "اختيارات متعددة", value: "MULTI_SELECT" },
    { label: "مرجع", value: "REFERENCE" },
];

export const categoryAttributeReferenceSourceOptions: AppOption<CategoryAttributeReferenceSource>[] =
    [
        { label: "محافظة", value: "GOVERNORATE" },
        { label: "مدينة", value: "CITY" },
        { label: "منطقة", value: "REGION" },
        { label: "تصنيف", value: "CATEGORY" },
        { label: "تصنيف متجر", value: "STORE_CATEGORY" },
        { label: "موديل سيارة", value: "CAR_MODEL" },
    ];