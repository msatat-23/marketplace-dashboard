import classes from "./submit-btn.module.css";



type SubmitBtnProps = {
    type: HTMLButtonElement["type"];
    onClick: () => void;
    loading: boolean;
    text: string;
};


const SubmitBtn = (
    {
        type,
        onClick,
        loading,
        text }: SubmitBtnProps) => {




    return (
        <button
            className={classes.submitButton}
            type={type}
            onClick={onClick}
            disabled={loading}>
            {text}
        </button>
    );
};

export default SubmitBtn;
