import type { AppOption } from "../../../app/types/filtersTypes";
import type {
    ListingsFilters,
} from "../types/listings.types";

export const listingStatusOptions: AppOption<ListingsFilters["status"]>[] = [
    { value: "ALL", label: "الكل" },
    { value: "PENDING", label: "معلق" },
    { value: "PUBLISHED", label: "منشور" },
    { value: "REJECTED", label: "مرفوض" },
    { value: "SOLDOUT", label: "مباع" },
];

export const listingSellerTypeOptions: AppOption<ListingsFilters["sellerType"]>[] = [
    { value: "ALL", label: "الكل" },
    { value: "USER", label: "مستخدم" },
    { value: "STORE", label: "متجر" },
];

export const listingSortByOptions: AppOption<ListingsFilters["sortBy"]>[] = [
    { value: "createdAt", label: "تاريخ الإنشاء" },
    { value: "title", label: "العنوان" },
    { value: "price", label: "السعر" },
    { value: "status", label: "الحالة" },
];

export const listingSortOrderOptions: AppOption<ListingsFilters["sortOrder"]>[] = [
    { value: "desc", label: "تنازلي" },
    { value: "asc", label: "تصاعدي" },
];