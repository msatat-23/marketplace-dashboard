import classes from "./image-picker-field.module.css";
import { useEffect, useMemo } from "react";
import FieldWrapper from "./field-wrapper";
import AppInputError from "./app-input-error";



type ImagePickerFieldProps = {
    label: string;
    file: File | null;
    currentImageUrl?: string | null;
    error?: string;
    disabled?: boolean;
    accept?: string;
    previewAlt?: string;
    onFileChange: (file: File | null) => void;
};



const ImagePickerField = ({
    label,
    file,
    currentImageUrl = null,
    error,
    disabled = false,
    accept = "image/*",
    previewAlt = "preview",
    onFileChange,
}: ImagePickerFieldProps) => {


    const previewUrl = useMemo(() => {
        if (!file) return null;
        return URL.createObjectURL(file);
    }, [file]);


    useEffect(() => {


        return () => {
            if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };

    }, [previewUrl]);

    const displayedImage = previewUrl || currentImageUrl || null;



    return (
        <FieldWrapper label={label}>

            <div className={classes.wrapper}>

                <input
                    type="file"
                    accept={accept}
                    disabled={disabled}
                    className={classes.input}
                    onChange={(e) => {
                        const nextFile = e.target.files?.[0] ?? null;
                        onFileChange(nextFile);
                    }} />

                {
                    displayedImage && (

                        <div className={classes.previewWrapper}>

                            <img
                                src={displayedImage}
                                alt={previewAlt}
                                className={classes.previewImage} />

                            {
                                file && (
                                    <button
                                        type="button"
                                        className={classes.removeButton}
                                        onClick={() => onFileChange(null)}
                                        disabled={disabled} >
                                        إزالة الصورة المختارة
                                    </button>)
                            }

                        </div>)
                }

                <AppInputError error={error} />

            </div>

        </FieldWrapper>
    );
};

export default ImagePickerField;