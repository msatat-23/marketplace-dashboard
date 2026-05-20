import type { StoresFilters } from "../types/stores.types";

export const initialFilters: StoresFilters = {
    search: "",
    status: "ALL",
    cityId: "",
    isVerified: "ALL",
    sortBy: "createdAt",
    sortOrder: "desc",
};