import classes from "./preview-icon.module.css";


type IconPreviewBoxProps = {
    iconUrl?: string | null;
    alt?: string;
    placeholder?: string;
};

const IconPreviewBox = (
    {
        iconUrl,
        alt = "Icon preview",
        placeholder = "لا توجد أيقونة",
    }: IconPreviewBoxProps) => {



    return (
        <div className={classes.previewBox}>

            {
                iconUrl
                    ?
                    <img
                        src={iconUrl}
                        alt={alt}
                        className={classes.previewImage} />
                    :
                    <div className={classes.placeholder}>
                        {placeholder}
                    </div>
            }

        </div>
    );
};
export default IconPreviewBox;
