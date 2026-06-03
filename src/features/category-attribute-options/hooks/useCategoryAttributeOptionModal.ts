// hooks/useCategoryAttributeOptionModal.ts

import { useState } from "react";
import type { CategoryAttributeOptionListItem } from "../types/category-attribute-options.types";
import type { CategoryAttributeOptionFormValues } from "../types/category-attribute-options.form.types";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    createCategoryAttributeOptionRequest,
    updateCategoryAttributeOptionRequest,
} from "../api/category-attribute-options.api";
import {
    mapFormValuesToCreatePayload,
    mapFormValuesToUpdatePayload,
} from "../utils/category-attribute-options.form";

export type UseCategoryAttributeOptionModalReturn = {
    modal: {
        isOpen: boolean;
        mode: "create" | "edit";
        selectedOption: CategoryAttributeOptionListItem | null;
        loading: boolean;
        error: string | null;
    };
    actions: {
        openCreate: () => void;
        openEdit: (option: CategoryAttributeOptionListItem) => void;
        close: () => void;
        submit: (values: CategoryAttributeOptionFormValues) => Promise<void>;
    };
};

export const useCategoryAttributeOptionModal = (
    attributeId: string,
    refetchPage: () => Promise<void>
): UseCategoryAttributeOptionModalReturn => {
    const [isOpen, setIsOpen] = useState(false);
    const [mode, setMode] = useState<"create" | "edit">("create");
    const [selectedOption, setSelectedOption] =
        useState<CategoryAttributeOptionListItem | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const openCreate = () => {
        setMode("create");
        setSelectedOption(null);
        setError(null);
        setIsOpen(true);
    };

    const openEdit = (option: CategoryAttributeOptionListItem) => {
        setMode("edit");
        setSelectedOption(option);
        setError(null);
        setIsOpen(true);
    };

    const close = () => {
        if (loading) return;
        setIsOpen(false);
        setSelectedOption(null);
        setError(null);
    };

    const submit = async (values: CategoryAttributeOptionFormValues) => {
        try {
            setLoading(true);
            setError(null);

            if (mode === "create") {
                await createCategoryAttributeOptionRequest(
                    mapFormValuesToCreatePayload(attributeId, values)
                );
            } else if (selectedOption) {
                await updateCategoryAttributeOptionRequest({
                    id: selectedOption.id,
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
        modal: { isOpen, mode, selectedOption, loading, error },
        actions: { openCreate, openEdit, close, submit },
    };
};