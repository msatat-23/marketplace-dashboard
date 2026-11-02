import classes from "./delete-btn.module.css";
import { Trash2 } from "lucide-react";

type DeleteButtonProps = {
    onClick: () => void;
    disabled?: boolean;
    text: string;
};

const DeleteButton = (
    {
        onClick,
        disabled = false,
        text,
    }: DeleteButtonProps) => {


    return (
        <button
            type="button"
            className={classes.deleteButton}
            onClick={onClick}
            disabled={disabled}>

            <Trash2 size={18} />

            <span>{text}</span>

        </button>
    );
};

export default DeleteButton;
