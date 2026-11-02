import classes from "./table-action-btn.module.css";

type TableActionBtnVariant = "primary" | "success" | "danger" | "secondary";

type TableActionBtnProps = {
    type?: HTMLButtonElement["type"];
    text: string;
    onClick: () => void;
    loading?: boolean;
    disabled?: boolean;
    variant?: TableActionBtnVariant;
    fullWidth?: boolean;
};

const TableActionBtn = (
    {
        type = "button",
        text,
        onClick,
        loading = false,
        disabled = false,
        variant = "primary",
        fullWidth = false,
    }: TableActionBtnProps) => {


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

export default TableActionBtn;