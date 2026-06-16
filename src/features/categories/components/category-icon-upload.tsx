import { useEffect, useRef, useState } from "react";
import classes from "./category-icon-upload.module.css";
import { useCategoryIconUpload } from "../hooks/useCategoryIconUpload";
import AppInputError from "../../../components/shared/app-input-error";
import SubmitBtn from "../../../components/btns/submit-btn";
import AppHiddenImageInput from "../../../components/shared/app-hidden-image-input";
import IconPreviewBox from "../../../components/shared/preview-icon";
import DeleteButton from "../../../components/btns/delete-btn";

type CategoryIconUploadProps = {
    categoryId: string;
    currentIconUrl?: string | null;
    onUploadSuccess: () => Promise<void> | void;
};

const CategoryIconUpload = ({
    categoryId,
    currentIconUrl,
    onUploadSuccess,
}: CategoryIconUploadProps) => {


    const inputRef =
        useRef<HTMLInputElement | null>(null);


    const [previewUrl, setPreviewUrl] =
        useState<string | null>(currentIconUrl ?? null);


    const {
        uploading,
        uploadError,
        uploadIcon,
        deleteIcon,
        deleting
    } = useCategoryIconUpload(
        {
            categoryId,
            onUploadSuccess,
        });

    useEffect(() => {

        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };

    }, [previewUrl]);

    const handleSelectFile = async (event: React.ChangeEvent<HTMLInputElement>) => {


        const file = event.target.files?.[0];
        if (!file) return;

        const objectUrl = URL.createObjectURL(file);

        setPreviewUrl((prev) => {
            if (prev) {
                URL.revokeObjectURL(prev);
            }

            return objectUrl;
        });

        await uploadIcon(file);

        if (inputRef.current) {
            inputRef.current.value = "";
        }


        onUploadSuccess();

    };


    const handleDelete = async () => {
        await deleteIcon(categoryId);
    };

    const submitBtnText = uploading
        ? "جاري الرفع..."
        : "رفع أيقونة";




    return (
        <div className={classes.wrapper}>

            <IconPreviewBox
                iconUrl={previewUrl || currentIconUrl} />


            <div className={classes.actions}>

                <AppHiddenImageInput
                    inputRef={inputRef}
                    onChange={handleSelectFile} />

                {
                    previewUrl &&
                    <DeleteButton
                        text={deleting ? "جاري الحذف" : "حذف"}
                        onClick={handleDelete}
                        disabled={deleting} />
                }

                <SubmitBtn
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    loading={uploading}
                    text={submitBtnText} />

            </div>

            <AppInputError error={uploadError} />

        </div>
    );
};

export default CategoryIconUpload;