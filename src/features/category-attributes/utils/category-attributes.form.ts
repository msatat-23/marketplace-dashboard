import type { CategoryAttributeListItem } from "../types/category-attributes.types";
import type {
    CategoryAttributeFormValues,
    CreateCategoryAttributePayload,
    UpdateCategoryAttributePayload,
} from "../types/category-attributes.form.types";

export const initialCategoryAttributeFormValues: CategoryAttributeFormValues = {
    name: "",
    dataType: "TEXT",
    referenceSource: "",
    dependsOnAttrId: "",
    unit: "",
    isRequired: false,
    isFilterable: false,
    isSortable: false,
    showInCard: false,
    sortOrder: 0,
    isActive: true,
};

export const mapCategoryAttributeToFormValues = (
    attribute: CategoryAttributeListItem
): CategoryAttributeFormValues => {
    return {
        name: attribute.name,
        dataType: attribute.dataType,
        referenceSource: attribute.referenceSource ?? "",
        dependsOnAttrId: attribute.dependsOnAttrId ?? "",
        unit: attribute.unit ?? "",
        isRequired: attribute.isRequired,
        isFilterable: attribute.isFilterable,
        isSortable: attribute.isSortable,
        showInCard: attribute.showInCard,
        sortOrder: attribute.sortOrder,
        isActive: attribute.isActive,
    };
};

export const mapFormValuesToCreatePayload = (
    categoryId: string,
    values: CategoryAttributeFormValues
): CreateCategoryAttributePayload => {
    return {
        categoryId,
        name: values.name.trim(),
        dataType: values.dataType,
        referenceSource: values.referenceSource || null,
        dependsOnAttrId: values.dependsOnAttrId.trim()
            ? values.dependsOnAttrId
            : null,
        unit: values.unit.trim() ? values.unit.trim() : null,
        isRequired: values.isRequired,
        isFilterable: values.isFilterable,
        isSortable: values.isSortable,
        showInCard: values.showInCard,
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};

export const mapFormValuesToUpdatePayload = (
    values: CategoryAttributeFormValues
): UpdateCategoryAttributePayload => {
    return {
        name: values.name.trim(),
        dataType: values.dataType,
        referenceSource: values.referenceSource || null,
        dependsOnAttrId: values.dependsOnAttrId.trim()
            ? values.dependsOnAttrId
            : null,
        unit: values.unit.trim() ? values.unit.trim() : null,
        isRequired: values.isRequired,
        isFilterable: values.isFilterable,
        isSortable: values.isSortable,
        showInCard: values.showInCard,
        sortOrder: values.sortOrder,
        isActive: values.isActive,
    };
};