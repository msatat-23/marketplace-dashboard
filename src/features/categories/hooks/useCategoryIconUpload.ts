import { useState } from "react";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import {
    confirmCategoryIconUploadRequest,
    deleteCategoryIconRequest,
    signCategoryIconUploadRequest,
} from "../api/category-uploads.api";
import { uploadFileToCloudinary } from "../utils/category-uploads.utils";

type UseCategoryIconUploadParams = {
    categoryId: string;
    onUploadSuccess?: () => Promise<void> | void;
};

export const useCategoryIconUpload = ({
    categoryId,
    onUploadSuccess,
}: UseCategoryIconUploadParams) => {


    const [uploading, setUploading] = useState(false);

    const [uploadError, setUploadError] =
        useState<string | null>(null);

    const [deleting, setDeleting] = useState(false);

    const uploadIcon = async (file: File) => {

        try {

            setUploading(true);
            setUploadError(null);

            const signResult = await signCategoryIconUploadRequest({
                purpose: "category-icon",
                entityId: categoryId,
                fileName: file.name,
                mimeType: file.type,
                fileSize: file.size,
            });

            const signed = signResult.data;

            const uploaded = await uploadFileToCloudinary({
                uploadUrl: signed.uploadUrl,
                file,
                apiKey: signed.apiKey,
                timestamp: signed.timestamp,
                signature: signed.signature,
                folder: signed.folder,
                publicId: signed.publicId,
            });

            await confirmCategoryIconUploadRequest({
                purpose: "category-icon",
                entityId: categoryId,
                publicId: uploaded.public_id,
                secureUrl: uploaded.secure_url,
                resourceType: uploaded.resource_type,
            });

            await onUploadSuccess?.();

        } catch (error) {

            setUploadError(handleBackendError(error));

        } finally {
            setUploading(false);
        }
    };

    const deleteIcon = async (categoryId: string) => {
        try {

            setDeleting(true);

            await deleteCategoryIconRequest(categoryId);

            await onUploadSuccess?.();
        } catch (error) {
            setUploadError(handleBackendError(error));
        } finally {
            setDeleting(false);
        }
    };

    return {
        uploading,
        uploadError,
        uploadIcon,
        deleteIcon,
        deleting,
        clearUploadError: () => setUploadError(null),
    };
};