import type { ReactNode } from "react";
import classes from "./mobile-only-card.module.css";



type MobileOnlyProps = {
    children: ReactNode;
};

const MobileOnlyCard = ({ children }: MobileOnlyProps) => {




    return <div className={classes.mobileOnly}>
        {children}
    </div>
};
export default MobileOnlyCard;