import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type {
    CategoryAttributeOptionFormValues,
    CreateCategoryAttributeOptionPayload,
    UpdateCategoryAttributeOptionPayload,
} from "../types/category-attribute-options.form.types";

export const initialCategoryAttributeOptionFormValues: CategoryAttributeOptionFormValues =
{
    value: "",
    sortOrder: 0,
    isActive: true,
};

export const mapCategoryAttributeOptionToFormValues = (
    option: CategoryAttributeOptionListItem
): CategoryAttributeOptionFormValues => {
    return {
        value: option.value,
        sortOrder: option.sortOrder,
        isActive: option.isActive,
    };
};

export const mapFormValuesToCreatePayload = (
    attributeId: string,
    values: CategoryAttributeOptionFormValues
): CreateCategoryAttributeOptionPayload => {
    return {
        attributeId,
        value: values.value.trim(),
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};

export const mapFormValuesToUpdatePayload = (
    values: CategoryAttributeOptionFormValues
): UpdateCategoryAttributeOptionPayload => {
    return {
        value: values.value.trim(),
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};