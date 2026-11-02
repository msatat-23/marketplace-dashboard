import type { zindexTypes } from "../../app/types/stylesTypes";
import classes from "./backdrop.module.css";
import type { ReactNode } from "react";


interface BackdropProps {
    children: ReactNode;
    zindexClass: zindexTypes;
    onClick: () => void;
};



const Backdrop = ({ children, zindexClass, onClick }: BackdropProps) => {

    return <div className={`${classes.backdrop} ${classes[zindexClass]}`} onClick={onClick}>
        {children}
    </div>
};
export default Backdrop;