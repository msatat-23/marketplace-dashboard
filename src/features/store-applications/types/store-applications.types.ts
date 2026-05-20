import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type { SortOrder } from "../../../app/types/sortingTypes";

export type StoreApplicationStatus =
    | "DRAFT"
    | "PENDING"
    | "NEEDS_CHANGES"
    | "APPROVED"
    | "REJECTED"
    | "CANCELLED";

export type StoreApplicationListItem = {
    id: string;
    name: string;
    storeType: string;
    email: string;
    status: StoreApplicationStatus;
    createdAt: string;
    submittedAt: string | null;
    reviewedAt: string | null;
    city: {
        id: string;
        name: string;
    },
    user: {
        id: string;
        fullName: string;
        phone: string;
        email: string | null;
    };
};

export type StoreApplicationsSummary = {
    totalApplications: number;
    pendingApplications: number;
    approvedApplications: number;
    needsChangesApplications: number;
    rejectedApplications: number;
};

export type StoreApplicationsSortBy =
    | "createdAt"
    | "submittedAt"
    | "reviewedAt"
    | "status";

export type StoreApplicationsFilters = {
    search: string;
    status: "ALL" | StoreApplicationStatus;
    cityId: string;
    sortBy: StoreApplicationsSortBy;
    sortOrder: SortOrder;
};

export type StoreApplicationsPageData = {
    summary: StoreApplicationsSummary;
    applications: StoreApplicationListItem[];
    pagination: PaginationMeta;
};


export type useStoreApplicationsFilterReturn = {
    filters: StoreApplicationsFilters;

    updateSearch: (value: string) => void;
    updateStatus: (value: StoreApplicationsFilters["status"]) => void;
    updateCity: (value: string) => void;
    updateSortBy: (value: StoreApplicationsFilters["sortBy"]) => void;
    updateSortOrder: (value: StoreApplicationsFilters["sortOrder"]) => void;

    clearFilters: () => void;
    setFilters: React.Dispatch<React.SetStateAction<StoreApplicationsFilters>>;
};