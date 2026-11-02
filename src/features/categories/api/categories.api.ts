import { apiClient } from "../../../services/api/apiClient";
import type {
    CreateCategoryApiResponse,
    CreateCategoryRequestParams,
    GetCategoriesListApiResponse,
    GetCategoriesListRequestParams,
    GetCategoriesSummaryApiResponse,
    UpdateCategoryApiResponse,
    UpdateCategoryRequestParams,
} from "../types/categories.api.types";
import { categoriesApiRoutes } from "../constants/categories-api-routes";
import { buildCategoriesQueryParams } from "../utils/categories.query-params";

export const getCategoriesListRequest = async ({
    page,
    limit,
    filters,
}: GetCategoriesListRequestParams) => {
    const queryString = buildCategoriesQueryParams({
        page,
        limit,
        filters,
    });

    const response = await apiClient.get<GetCategoriesListApiResponse>(
        `${categoriesApiRoutes.GET_CATEGORIES_LIST}?${queryString}`
    );

    return response.data;
};

export const getCategoriesSummaryRequest = async () => {
    const response = await apiClient.get<GetCategoriesSummaryApiResponse>(
        categoriesApiRoutes.GET_CATEGORIES_SUMMARY
    );

    return response.data;
};

export const createCategoryRequest = async (
    payload: CreateCategoryRequestParams
) => {
    const response = await apiClient.post<CreateCategoryApiResponse>(
        categoriesApiRoutes.CREATE_CATEGORY,
        payload
    );

    return response.data;
};

export const updateCategoryRequest = async ({
    id,
    payload,
}: UpdateCategoryRequestParams) => {
    const response = await apiClient.patch<UpdateCategoryApiResponse>(
        categoriesApiRoutes.UPDATE_CATEGORY(id),
        payload
    );

    return response.data;
};