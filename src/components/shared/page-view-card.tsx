import type { ReactNode } from "react";
import classes from "./page-view-card.module.css";


export type PageCardProps = {
    children: ReactNode;
};

const PageViewCard = ({ children }: PageCardProps) => {


    return <section className={classes.page}>
        {children}
    </section>;

};

export default PageViewCard;