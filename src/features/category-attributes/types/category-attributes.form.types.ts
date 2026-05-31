import type {
    CategoryAttributeDataType,
    CategoryAttributeReferenceSource,
} from "./category-attributes.types";

export type CategoryAttributeFormValues = {
    name: string;
    dataType: CategoryAttributeDataType;
    referenceSource: CategoryAttributeReferenceSource | "";
    dependsOnAttrId: string;
    unit: string;
    isRequired: boolean;
    isFilterable: boolean;
    isSortable: boolean;
    showInCard: boolean;
    sortOrder: number;
    isActive: boolean;
};

export type CategoryAttributeFormProperties = keyof CategoryAttributeFormValues;

export type CreateCategoryAttributePayload = {
    categoryId: string;
    name: string;
    dataType: CategoryAttributeDataType;
    referenceSource?: CategoryAttributeReferenceSource | null;
    dependsOnAttrId?: string | null;
    unit?: string | null;
    isRequired: boolean;
    isFilterable: boolean;
    isSortable: boolean;
    showInCard: boolean;
    sortOrder: number;
    isActive: boolean;
};

export type UpdateCategoryAttributePayload =
    Partial<Omit<CreateCategoryAttributePayload, "categoryId">>;