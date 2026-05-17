import type { AppOption } from "../../../app/types/filtersTypes";
import type { UsersFilters } from "../types/users.types";



export const userStatusOptions: AppOption<UsersFilters["status"]>[] =
    [
        { value: "ALL", label: "الكل" },
        { value: "ACTIVE", label: "نشط" },
        { value: "PENDING", label: "معلق" },
        { value: "SUSPENDED", label: "موقوف" },
    ];

export const userRoleOptions: AppOption<UsersFilters["role"]>[] =
    [
        { value: "ALL", label: "الكل" },
        { value: "USER", label: "User" },
        { value: "ADMIN", label: "Admin" },
        { value: "SUPERADMIN", label: "Super Admin" },
    ];

export const userSortByOptions: AppOption<UsersFilters["sortBy"]>[] =
    [
        { value: "createdAt", label: "تاريخ الإنشاء" },
        { value: "fullName", label: "الاسم" },
        { value: "lastLoginAt", label: "آخر تسجيل دخول" },
        { value: "status", label: "الحالة" },
    ];

export const userSortOrderOptions: AppOption<UsersFilters["sortOrder"]>[] =
    [
        { value: "desc", label: "تنازلي" },
        { value: "asc", label: "تصاعدي" },
    ];