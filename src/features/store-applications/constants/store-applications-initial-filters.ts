import type { StoreApplicationsFilters } from "../types/store-applications.types";


export const initialFilters: StoreApplicationsFilters = {
    search: "",
    status: "ALL",
    cityId: "",
    sortBy: "createdAt",
    sortOrder: "desc",
};