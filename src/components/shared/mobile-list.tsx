import classes from "./mobile-list.module.css";
import type { ReactNode } from "react";


type UsersMobileListProps = {
    children: ReactNode;
};


const MobileList = ({ children }: UsersMobileListProps) => {






    return (
        <section className={classes.list}>
            {children}
        </section>
    );

};
export default MobileList;