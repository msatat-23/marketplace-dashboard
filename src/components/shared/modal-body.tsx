import type { ReactNode } from "react";
import classes from "./modal-body.module.css";




type ModalBodyProps = {
    children: ReactNode;
}

const ModalBody = (
    {
        children
    }: ModalBodyProps) => {



    return (
        <div className={classes.body}>
            {children}
        </div>
    )
};

export default ModalBody
