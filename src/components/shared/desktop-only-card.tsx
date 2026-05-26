import classes from "./desktop-only-card.module.css";
import type { ReactNode } from "react";


type DesktopOnlyProps = {
    children: ReactNode;
};

const DesktopOnlyCard = ({ children }: DesktopOnlyProps) => {


    return <div className={classes.desktopOnly}>
        {children}
    </div>
};
export default DesktopOnlyCard;