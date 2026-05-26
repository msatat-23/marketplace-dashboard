import { stopPropagation } from "../../app/utils/handlePropagation";
import classes from "./modal.module.css";
import type { ReactNode } from "react";



type ModalProps = {
    children: ReactNode;
};

const Modal = ({ children }: ModalProps) => {


    return (
        <div className={classes.modal} onClick={stopPropagation}>
            {children}
        </div>
    );
};

export default Modal;
