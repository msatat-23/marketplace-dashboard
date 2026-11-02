import { apiClient } from "../../../services/api/apiClient";
import type {
    GetCategoryAttributesListApiResponse,
    GetCategoryAttributesListRequestParams,
    GetCategoryAttributesSummaryApiResponse,
    GetCategoryAttributesSummaryRequestParams,
} from "../types/category-attributes.api.types";
import type {
    CreateCategoryAttributePayload,
    UpdateCategoryAttributePayload,
} from "../types/category-attributes.form.types";
import { categoryAttributesApiRoutes } from "../constants/category-attributes-api-routes";
import { buildCategoryAttributesQueryParams } from "../utils/category-attributes.query-params";

type CreateCategoryAttributeApiResponse = {
    success: boolean;
    message: string;
    data: unknown;
};

type UpdateCategoryAttributeApiResponse = {
    success: boolean;
    message: string;
    data: unknown;
};

export const getCategoryAttributesListRequest = async ({
    categoryId,
    page,
    limit,
    filters,
}: GetCategoryAttributesListRequestParams) => {
    const queryString = buildCategoryAttributesQueryParams({
        categoryId,
        page,
        limit,
        filters,
    });

    const response = await apiClient.get<GetCategoryAttributesListApiResponse>(
        `${categoryAttributesApiRoutes.GET_CATEGORY_ATTRIBUTES_LIST(categoryId)}?${queryString}`
    );

    return response.data;
};

export const getCategoryAttributesSummaryRequest = async ({
    categoryId,
}: GetCategoryAttributesSummaryRequestParams) => {
    const response =
        await apiClient.get<GetCategoryAttributesSummaryApiResponse>(
            categoryAttributesApiRoutes.GET_CATEGORY_ATTRIBUTES_SUMMARY(categoryId)
        );

    return response.data;
};

export const createCategoryAttributeRequest = async (
    payload: CreateCategoryAttributePayload
) => {
    const response = await apiClient.post<CreateCategoryAttributeApiResponse>(
        categoryAttributesApiRoutes.CREATE_CATEGORY_ATTRIBUTE,
        payload
    );

    return response.data;
};

export const updateCategoryAttributeRequest = async ({
    id,
    payload,
}: {
    id: string;
    payload: UpdateCategoryAttributePayload;
}) => {
    const response = await apiClient.patch<UpdateCategoryAttributeApiResponse>(
        categoryAttributesApiRoutes.UPDATE_CATEGORY_ATTRIBUTE(id),
        payload
    );

    return response.data;
};