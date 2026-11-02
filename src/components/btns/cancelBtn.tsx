import classes from "./cancelBtn.module.css";


type CancelBtnProps = {
    onClose: () => void;
    loading: boolean;
    title?: string;
};


const CancelBtn = (
    {
        onClose,
        loading,
        title = "إلغاء"
    }: CancelBtnProps) => {




    return (
        <button
            type="button"
            className={classes.cancelButton}
            onClick={onClose}
            disabled={loading}>
            {title}
        </button>
    );
};

export default CancelBtn;
