import classes from "./modal-section.module.css";
import type { ReactNode } from "react";

type ModalSectionProps = {
    children: ReactNode;
};

const ModalSection = ({ children }: ModalSectionProps) => {


    return (
        <div className={classes.section}>
            {children}
        </div>
    );
};

export default ModalSection;