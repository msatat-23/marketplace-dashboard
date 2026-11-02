import type { ReactNode } from "react";
import classes from "./info-box.module.css";


type InfoBoxProps = {
    children: ReactNode;
};

const InfoBox = ({ children }: InfoBoxProps) => {


    return (
        <div className={classes.infoBox}>
            {children}
        </div>
    )
}

export default InfoBox;
