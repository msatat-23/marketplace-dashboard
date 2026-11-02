import type { ReactNode } from "react";
import classes from "./modal-grid.module.css";


type ModalGridProps = {
    children: ReactNode;
};


const ModalGrid = ({ children }: ModalGridProps) => {




    return (
        <div className={classes.grid}>
            {children}
        </div>
    );
};

export default ModalGrid;
