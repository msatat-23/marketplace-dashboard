import classes from "./viewBtn.module.css";


type ViewBtnProps = {
    title: string;
};

const ViewBtn = (
    {
        title
    }: ViewBtnProps) => {


    return (
        <button type="button" className={classes.viewButton}>
            {title}
        </button>
    );
};
export default ViewBtn;