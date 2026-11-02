import { useState } from "react";
import type { CategoryListItem } from "../types/categories.types";
import type { CategoryFormValues } from "../types/categories.form.types";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    createCategoryRequest,
    updateCategoryRequest,
} from "../api/categories.api";
import {
    mapFormValuesToCreatePayload,
    mapFormValuesToUpdatePayload,
} from "../utils/categories.form";



export type UseCategoryModalReturn = {

    modal: {
        isOpen: boolean;
        mode: "create" | "edit";
        selectedCategory: CategoryListItem | null;
        loading: boolean;
        error: string | null;
    };

    actions: {
        openCreate: () => void;
        openEdit: (category: CategoryListItem) => void;
        close: () => void;
        submit: (values: CategoryFormValues) => Promise<void>;
        refetchPage: () => Promise<void>;
    };

};



export const useCategoryModal =
    (refetchPage: () => Promise<void>): UseCategoryModalReturn => {

        const [isOpen, setIsOpen] = useState(false);

        const [mode, setMode] = useState<"create" | "edit">("create");

        const [selectedCategory, setSelectedCategory] =
            useState<CategoryListItem | null>(null);

        const [loading, setLoading] = useState(false);
        const [error, setError] = useState<string | null>(null);

        const openCreate = () => {

            setMode("create");
            setSelectedCategory(null);
            setError(null);
            setIsOpen(true);

        };

        const openEdit = (category: CategoryListItem) => {

            setMode("edit");
            setSelectedCategory(category);
            setError(null);
            setIsOpen(true);

        };

        const close = () => {

            if (loading) return;
            setIsOpen(false);
            setSelectedCategory(null);
            setError(null);

        };

        const submit = async (values: CategoryFormValues) => {

            try {
                setLoading(true);
                setError(null);

                if (mode === "create") {

                    await createCategoryRequest(
                        mapFormValuesToCreatePayload(values)
                    );

                } else if (selectedCategory) {

                    await updateCategoryRequest({
                        id: selectedCategory.id,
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
                selectedCategory,
                loading,
                error,
            },

            actions: {
                openCreate,
                openEdit,
                close,
                submit,
                refetchPage
            },
        };
    };