import type { AppOption } from "../../../app/types/filtersTypes";
import type { StoresFilters } from "../types/stores.types";

export const storeStatusOptions: AppOption<StoresFilters["status"]>[] = [
    { label: "الكل", value: "ALL" },
    { label: "نشط", value: "ACTIVE" },
    { label: "قيد الانتظار", value: "PENDING" },
    { label: "موقوف", value: "SUSPENDED" },
    { label: "موقوف من الإدارة", value: "SUSPENDED_BY_ADMIN" },
    { label: "مرفوض", value: "REJECTED" },
];

export const storeVerificationOptions: AppOption<StoresFilters["isVerified"]>[] =
    [
        { label: "الكل", value: "ALL" },
        { label: "موثق", value: "true" },
        { label: "غير موثق", value: "false" },
    ];

export const storeSortByOptions: AppOption<StoresFilters["sortBy"]>[] = [
    { label: "تاريخ الإنشاء", value: "createdAt" },
    { label: "الاسم", value: "name" },
    { label: "الحالة", value: "status" },
];

export const storeSortOrderOptions: AppOption<StoresFilters["sortOrder"]>[] =
    [
        { label: "تنازلي", value: "desc" },
        { label: "تصاعدي", value: "asc" },
    ];