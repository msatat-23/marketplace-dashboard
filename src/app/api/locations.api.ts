import { apiClient } from "../../services/api/apiClient";
import type { SearchCitiesResponse } from "../types/locationsTypes";
import { locationsApiRoutes } from "./locationsApiRoutes";

type SearchCitiesRequestParams = {
    q?: string;
    limit?: number;
};

export const searchCitiesRequest = async (params: SearchCitiesRequestParams = {}) => {



    const res =
        await apiClient.get<SearchCitiesResponse>(locationsApiRoutes.SEARCH_CITIES, { params });



    return res.data;
};