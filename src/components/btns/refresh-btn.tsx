import classes from "./refresh-btn.module.css";



type RefreshBtnProps = {
    onRefresh: () => void;
};


const RefreshBtn = (
    {
        onRefresh
    }: RefreshBtnProps) => {



    return (
        <button
            type="button"
            className={classes.refreshButton}
            onClick={onRefresh}>
            تحديث
        </button>
    );
};

export default RefreshBtn;
