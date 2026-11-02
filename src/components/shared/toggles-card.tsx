import classes from "./toggels-card.module.css";
import type { ReactNode } from "react";



type TogglesCardProps = {
    children: ReactNode
};



const TogglesCard = ({ children }: TogglesCardProps) => {


    return (
        <div className={classes.toggles}>
            {children}
        </div>
    )
}

export default TogglesCard;
