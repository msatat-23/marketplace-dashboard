import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type StoreStatus =
    | "ACTIVE"
    | "PENDING"
    | "SUSPENDED"
    | "SUSPENDED_BY_ADMIN"
    | "REJECTED";

export type StoreListItem = {
    id: string;
    name: string;
    storeType: string;
    description: string;
    cardImageUrl: string;
    logoUrl: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    status: StoreStatus;
    isVerified: boolean;
    createdAt: string;
    city: {
        id: string;
        name: string;
    };
    user: {
        id: string;
        fullName: string;
        phone: string;
        email: string | null;
    };
};

export type StoresSummary = {
    totalStores: number;
    activeStores: number;
    pendingStores: number;
    suspendedStores: number;
    verifiedStores: number;
};

export type StoresSortBy = "createdAt" | "name" | "status";

export type StoresFilters = {
    search: string;
    status: "ALL" | StoreStatus;
    cityId: string;
    isVerified: "ALL" | "true" | "false";
    sortBy: StoresSortBy;
    sortOrder: SortOrder;
};

export type StoresPageData = {
    summary: StoresSummary;
    stores: StoreListItem[];
    pagination: PaginationMeta;
};