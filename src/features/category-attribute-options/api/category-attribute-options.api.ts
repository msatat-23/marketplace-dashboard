import { apiClient } from "../../../services/api/apiClient";
import type {
    GetCategoryAttributeOptionsListApiResponse,
    GetCategoryAttributeOptionsListRequestParams,
    GetCategoryAttributeOptionsSummaryApiResponse,
    GetCategoryAttributeOptionsSummaryRequestParams,
} from "../types/category-attribute-options.api.types";
import { categoryAttributeOptionsApiRoutes } from "../constants/category-attribute-options-api-routes";
import { buildCategoryAttributeOptionsQueryParams } from "../utils/category-attribute-options.query-params";
import type {
    CreateCategoryAttributeOptionPayload,
    UpdateCategoryAttributeOptionPayload,
} from "../types/category-attribute-options.form.types";

type CreateCategoryAttributeOptionApiResponse = {
    success: boolean;
    message: string;
};

type UpdateCategoryAttributeOptionApiResponse = {
    success: boolean;
    message: string;
};

export const getCategoryAttributeOptionsListRequest = async ({
    attributeId,
    page,
    limit,
    filters,
}: GetCategoryAttributeOptionsListRequestParams) => {
    const queryString = buildCategoryAttributeOptionsQueryParams({
        attributeId,
        page,
        limit,
        filters,
    });

    const response =
        await apiClient.get<GetCategoryAttributeOptionsListApiResponse>(
            `${categoryAttributeOptionsApiRoutes.GET_CATEGORY_ATTRIBUTE_OPTIONS_LIST(attributeId)}?${queryString}`
        );

    return response.data;
};

export const getCategoryAttributeOptionsSummaryRequest = async ({
    attributeId,
}: GetCategoryAttributeOptionsSummaryRequestParams) => {
    const response =
        await apiClient.get<GetCategoryAttributeOptionsSummaryApiResponse>(
            categoryAttributeOptionsApiRoutes.GET_CATEGORY_ATTRIBUTE_OPTIONS_SUMMARY(
                attributeId
            )
        );

    return response.data;
};

export const createCategoryAttributeOptionRequest = async (
    payload: CreateCategoryAttributeOptionPayload
) => {
    const response =
        await apiClient.post<CreateCategoryAttributeOptionApiResponse>(
            categoryAttributeOptionsApiRoutes.CREATE_CATEGORY_ATTRIBUTE_OPTION(
                payload.attributeId
            ),
            {
                value: payload.value,
                sortOrder: payload.sortOrder,
                isActive: payload.isActive,
            }
        );

    return response.data;
};

export const updateCategoryAttributeOptionRequest = async ({
    id,
    payload,
}: {
    id: string;
    payload: UpdateCategoryAttributeOptionPayload;
}) => {
    const response =
        await apiClient.patch<UpdateCategoryAttributeOptionApiResponse>(
            categoryAttributeOptionsApiRoutes.UPDATE_CATEGORY_ATTRIBUTE_OPTION(id),
            payload
        );

    return response.data;
};