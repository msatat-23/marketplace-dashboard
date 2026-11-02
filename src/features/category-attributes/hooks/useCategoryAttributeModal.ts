import { useState } from "react";
import type {
    CategoryAttributeListItem,
    CategoryAttributeModalTypes,
} from "../types/category-attributes.types";
import type { CategoryAttributeFormValues } from "../types/category-attributes.form.types";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    createCategoryAttributeRequest,
    updateCategoryAttributeRequest,
} from "../api/category-attributes.api";
import {
    mapFormValuesToCreatePayload,
    mapFormValuesToUpdatePayload,
} from "../utils/category-attributes.form";

export type UseCategoryAttributeModalReturn = {
    modal: {
        isOpen: boolean;
        mode: CategoryAttributeModalTypes;
        selectedAttribute: CategoryAttributeListItem | null;
        loading: boolean;
        error: string | null;
    };

    actions: {
        openCreate: () => void;
        openEdit: (attribute: CategoryAttributeListItem) => void;
        close: () => void;
        submit: (values: CategoryAttributeFormValues) => Promise<void>;
    };
};

export const useCategoryAttributeModal = (
    categoryId: string,
    refetchPage: () => Promise<void>
): UseCategoryAttributeModalReturn => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] = useState<CategoryAttributeModalTypes>("create");
    const [selectedAttribute, setSelectedAttribute] =
        useState<CategoryAttributeListItem | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const openCreate = () => {
        setMode("create");
        setSelectedAttribute(null);
        setError(null);
        setIsOpen(true);
    };

    const openEdit = (attribute: CategoryAttributeListItem) => {
        setMode("edit");
        setSelectedAttribute(attribute);
        setError(null);
        setIsOpen(true);
    };

    const close = () => {
        if (loading) return;
        setIsOpen(false);
        setSelectedAttribute(null);
        setError(null);
    };

    const submit = async (values: CategoryAttributeFormValues) => {
        try {
            setLoading(true);
            setError(null);

            if (mode === "create") {
                await createCategoryAttributeRequest(
                    mapFormValuesToCreatePayload(categoryId, values)
                );
            } else if (selectedAttribute) {
                await updateCategoryAttributeRequest({
                    id: selectedAttribute.id,
                    payload: mapFormValuesToUpdatePayload(values),
                });
            }

            close();
            await refetchPage();
        } catch (err) {
            setError(handleBackendError(err));
        } finally {
            setLoading(false);
        }
    };

    return {
        modal: {
            isOpen,
            mode,
            selectedAttribute,
            loading,
            error,
        },

        actions: {
            openCreate,
            openEdit,
            close,
            submit,
        },
    };
};