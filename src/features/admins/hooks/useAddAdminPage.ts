import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { createAdminRequest } from "../api/add-admin.api";
import type { AddAdminFormValues } from "../types/add-admin.types";

const DEFAULT_VALUES: AddAdminFormValues = {
    fullName: "",
    phone: "",
    password: "",
    role: "ADMIN",
};

export const useAddAdminPage = () => {


    const [form, setForm] =
        useState<AddAdminFormValues>(DEFAULT_VALUES);

    const [successMessage, setSuccessMessage] =
        useState<string | null>(null);

    const createMutation = useMutation({
        mutationFn: async (payload: AddAdminFormValues) => {
            const res = await createAdminRequest(payload);
            return res.data;
        },
        onSuccess: (res) => {
            setSuccessMessage(
                res.message || "تم إنشاء الحساب الإداري بنجاح."
            );
            setForm(DEFAULT_VALUES);
        },
    });


    const updateField =
        <K extends keyof AddAdminFormValues>(
            key: K,
            value: AddAdminFormValues[K]
        ) => {
            setSuccessMessage(null);
            setForm((prev) => ({
                ...prev,
                [key]: value,
            }));
        };

    const submit = async () => {
        setSuccessMessage(null);
        await createMutation.mutateAsync(form);
    };

    return {
        form,
        successMessage,
        loadingCreate: createMutation.isPending,
        error: createMutation.error
            ? handleBackendError(createMutation.error)
            : null,
        updateField,
        submit,
    };
};