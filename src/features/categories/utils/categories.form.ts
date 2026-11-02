import type { CategoryListItem } from "../types/categories.types";
import type {
    CategoryFormValues,
    CreateCategoryPayload,
    UpdateCategoryPayload,
} from "../types/categories.form.types";

export const initialCategoryFormValues: CategoryFormValues = {
    parentId: "ROOT",
    name: "",
    description: "",
    showOnHome: false,
    homeSortOrder: 0,
    sortOrder: 0,
    isActive: true,
};

export const mapCategoryToFormValues = (
    category: CategoryListItem
): CategoryFormValues => {
    return {
        parentId: category.parentId ?? "ROOT",
        name: category.name,
        description: category.description,
        showOnHome: category.showOnHome,
        homeSortOrder: category.homeSortOrder,
        sortOrder: category.sortOrder,
        isActive: category.isActive,
    };
};

export const mapFormValuesToCreatePayload = (
    values: CategoryFormValues
): CreateCategoryPayload => {
    return {
        parentId: values.parentId.trim() === "ROOT" ? null : values.parentId,
        name: values.name.trim(),
        description: values.description.trim(),
        showOnHome: values.showOnHome,
        homeSortOrder: values.homeSortOrder,
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};

export const mapFormValuesToUpdatePayload = (
    values: CategoryFormValues
): UpdateCategoryPayload => {
    return {
        parentId: values.parentId.trim() === "ROOT" ? null : values.parentId,
        name: values.name.trim(),
        description: values.description.trim(),
        showOnHome: values.showOnHome,
        homeSortOrder: values.homeSortOrder,
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};