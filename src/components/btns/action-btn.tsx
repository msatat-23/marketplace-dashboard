import classes from "./action-btn.module.css";

type ActionBtnVariant = "primary" | "success" | "danger" | "secondary";

type ActionBtnProps = {
    type?: HTMLButtonElement["type"];
    text: string;
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: ActionBtnVariant;
    fullWidth?: boolean;
};

const ActionBtn = (
    {
        type = "button",
        text,
        onClick,
        loading = false,
        disabled = false,
        variant = "primary",
        fullWidth = false,
    }: ActionBtnProps) => {


    const className = `
        ${classes.button}
        ${variant === "primary" ? classes.primary : ""}
        ${variant === "success" ? classes.success : ""}
        ${variant === "danger" ? classes.danger : ""}
        ${variant === "secondary" ? classes.secondary : ""}
        ${fullWidth ? classes.fullWidth : ""}
    `;

    return (
        <button
            type={type}
            className={className}
            onClick={onClick}
            disabled={loading || disabled} >
            {loading ? "جارٍ التنفيذ..." : text}
        </button>
    );
};

export default ActionBtn;