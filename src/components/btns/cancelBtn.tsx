import classes from "./cancelBtn.module.css";


type CancelBtnProps = {
    onClose: () => void;
    loading: boolean;
};


const CancelBtn = (
    {
        onClose,
        loading
    }: CancelBtnProps) => {




    return (
        <button
            type="button"
            className={classes.cancelButton}
            onClick={onClose}
            disabled={loading}>
            إلغاء
        </button>
    );
};

export default CancelBtn;
