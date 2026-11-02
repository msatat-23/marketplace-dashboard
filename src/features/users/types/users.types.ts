import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type UserStatus = "ACTIVE" | "PENDING" | "SUSPENDED";
export type UserRole = "USER" | "ADMIN" | "SUPERADMIN";

export type UserListItem = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
    avatarUrl: string | null;
    city: {
        id: string;
        name: string;
    },
    status: UserStatus;
    role: UserRole;
    phoneVerified: boolean;
    emailVerified: boolean;
    createdAt: string;
    lastLoginAt: string | null;
};

export type UsersSummary = {
    totalUsers: number;
    activeUsers: number;
    pendingUsers: number;
    suspendedUsers: number;
};

export type UsersFilters = {
    search: string;
    status: "ALL" | UserStatus;
    role: "ALL" | UserRole;
    cityId: string;
    sortBy: UsersSortBy;
    sortOrder: SortOrder;
};

export type UsersSortBy =
    | "createdAt"
    | "fullName"
    | "lastLoginAt"
    | "status";

export type UsersPageData = {
    summary: UsersSummary;
    users: UserListItem[];
    pagination: PaginationMeta;
};

export type UseUsersFiltersReturn = {
    filters: UsersFilters;

    updateSearch: (value: string) => void;
    updateStatus: (value: UsersFilters["status"]) => void;
    updateRole: (value: UsersFilters["role"]) => void;
    updateCity: (value: string) => void;
    updateSortBy: (value: UsersFilters["sortBy"]) => void;
    updateSortOrder: (value: UsersFilters["sortOrder"]) => void;

    clearFilters: () => void;
    setFilters: React.Dispatch<React.SetStateAction<UsersFilters>>;
};

