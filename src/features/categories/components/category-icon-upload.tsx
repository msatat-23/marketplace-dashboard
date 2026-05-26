import { useRef } from "react";
import classes from "./category-icon-upload.module.css";
import { useCategoryIconUpload } from "../hooks/useCategoryIconUpload";
import AppInputError from "../../../components/shared/app-input-error";

type CategoryIconUploadProps = {
    categoryId: string;
    currentIconUrl?: string | null;
    onUploadSuccess?: () => Promise<void> | void;
};

const CategoryIconUpload = ({
    categoryId,
    currentIconUrl,
    onUploadSuccess,
}: CategoryIconUploadProps) => {


    const inputRef = useRef<HTMLInputElement | null>(null);

    const {
        uploading,
        uploadError,
        uploadIcon,
    } = useCategoryIconUpload({
        categoryId,
        onUploadSuccess,
    });

    const handleSelectFile = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];
        if (!file) return;

        await uploadIcon(file);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className={classes.wrapper}>

            <div className={classes.previewBox}>
                {
                    currentIconUrl
                        ? (<img
                            src={currentIconUrl}
                            alt="Category icon"
                            className={classes.previewImage} />)
                        : (
                            <div className={classes.placeholder}>لا توجد أيقونة</div>)
                }
            </div>

            <div className={classes.actions}>

                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    className={classes.hiddenInput}
                    onChange={handleSelectFile} />

                <button
                    type="button"
                    className={classes.uploadButton}
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}>
                    {uploading ? "جاري الرفع..." : "رفع أيقونة"}
                </button>

            </div>

            <AppInputError error={uploadError} />
        </div>
    );
};

export default CategoryIconUpload;