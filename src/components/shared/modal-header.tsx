import { ExitIcon } from "../icons/exit";
import classes from "./modal-header.module.css";



type ModalHeaderProps = {
    title: string;
    instructions: string;
    onClose: () => void;
};


const ModalHeader = (
    {
        title,
        instructions,
        onClose
    }: ModalHeaderProps) => {


    return <div className={classes.header}>

        <div>

            <h2 className={classes.title}>
                {title}
            </h2>

            <p className={classes.subtitle}>
                {instructions}
            </p>

        </div>

        <button
            type="button"
            className={classes.iconButton}
            onClick={onClose} >
            <ExitIcon />
        </button>

    </div>
};
export default ModalHeader;