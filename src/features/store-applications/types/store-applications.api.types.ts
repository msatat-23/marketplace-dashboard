import type {
    StoreApplicationsFilters,
    StoreApplicationsSummary,
    StoreApplicationListItem,
} from "./store-applications.types";
import type { PaginationMeta } from "../../../app/types/paginationTypes";

export type GetStoreApplicationsRequestParams = {
    page: number;
    limit: number;
    filters: StoreApplicationsFilters;
};

export type GetStoreApplicationsResponse = {
    success: boolean;
    data: {
        items: StoreApplicationListItem[];
        pagination: PaginationMeta;
    };
};

export type GetStoreApplicationsSummaryResponse = {
    success: boolean;
    data: StoreApplicationsSummary;
};

export type GetStoreApplicationsListRequestParams = {
    page: number;
    limit: number;
    filters: StoreApplicationsFilters;
};

export type GetStoreApplicationsListApiResponse = {
    success: boolean;
    data: {
        items: StoreApplicationListItem[];
        pagination: PaginationMeta;
    };
};

export type GetStoreApplicationsSummaryApiResponse = {
    success: boolean;
    data: StoreApplicationsSummary;
};