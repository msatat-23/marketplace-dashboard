import type { PaginationMeta } from "../../../app/types/paginationTypes";
import type {
    StoreListItem,
    StoresFilters,
    StoresSummary,
} from "./stores.types";

export type GetStoresListRequestParams = {
    page: number;
    limit: number;
    filters: StoresFilters;
};

export type GetStoresListApiResponse = {
    success: boolean;
    data: {
        items: StoreListItem[];
        pagination: PaginationMeta;
    };
};

export type GetStoresSummaryApiResponse = {
    success: boolean;
    data: StoresSummary;
};