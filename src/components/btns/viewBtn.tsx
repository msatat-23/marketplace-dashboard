import classes from "./viewBtn.module.css";


type ViewBtnProps = {
    title: string;
    onClick?: () => void
};

const ViewBtn = (
    {
        title,
        onClick
    }: ViewBtnProps) => {


    return (
        <button
            type="button"
            className={classes.viewButton}
            onClick={onClick}>
            {title}
        </button>
    );
};
export default ViewBtn;