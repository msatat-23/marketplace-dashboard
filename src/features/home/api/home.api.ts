import { apiClient } from "../../../services/api/apiClient";
import type { DashboardHomeApiResponse } from "../types/home.api.types";
import { homeApiRoutes } from "./homeApiRoutes";

export const getDashboardHomeRequest = async () => {

    const response =
        await apiClient.get<DashboardHomeApiResponse>(homeApiRoutes.GETDASHSTATS);

    console.log(response);

    return response.data;
};