import EmptyState from "./empty-state";
import classes from "./mobile-list.module.css";
import type { ReactNode } from "react";


type UsersMobileListProps = {
    children: ReactNode;
    isEmpty: boolean;
    emptyTitle?: string;
    emptyDescription?: string;
};


const MobileList = (
    {
        children,
        isEmpty,
        emptyTitle = "لاتوجد نتائج",
        emptyDescription = "لا توجد بيانات للعرض"
    }: UsersMobileListProps) => {



    if (isEmpty) {
        return <EmptyState
            title={emptyTitle}
            description={emptyDescription} />
    }


    return (
        <section className={classes.list}>
            {children}
        </section>
    );

};
export default MobileList;