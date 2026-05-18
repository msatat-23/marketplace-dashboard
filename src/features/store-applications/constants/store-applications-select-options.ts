import type { AppOption } from "../../../app/types/filtersTypes";
import type { StoreApplicationsFilters } from "../types/store-applications.types";


export const storeApplicationStatusOptions:
    AppOption<StoreApplicationsFilters["status"]>[] =
    [
        { value: "ALL", label: "الكل" },
        { value: "PENDING", label: "Pending" },
        { value: "APPROVED", label: "Approved" },
        { value: "NEEDS_CHANGES", label: "Needs Changes" },
        { value: "REJECTED", label: "Rejected" },
        { value: "DRAFT", label: "Draft" },
        { value: "CANCELLED", label: "Cancelled" },
    ];


export const storeApplicationSortByOptions:
    AppOption<StoreApplicationsFilters["sortBy"]>[] =
    [
        { value: "createdAt", label: "تاريخ الإنشاء" },
        { value: "reviewedAt", label: "تاريخ الإرسال" },
        { value: "status", label: "تاريخ المراجعة" },
        { value: "submittedAt", label: "الحالة" },
    ];

export const storeApplicationSortOrderOptions:
    AppOption<StoreApplicationsFilters["sortOrder"]>[] =
    [
        { value: "asc", label: "تصاعدي" },
        { value: "desc", label: "تنازلي" },
    ];

