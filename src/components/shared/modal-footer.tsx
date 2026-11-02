import classes from "./modal-footer.module.css";
import type { ReactNode } from "react";



type ModalFooterProps = {
    children: ReactNode;
};

const ModalFooter = ({ children }: ModalFooterProps) => {



    return (
        <div className={classes.footer}>
            {children}
        </div>
    );
};

export default ModalFooter;
