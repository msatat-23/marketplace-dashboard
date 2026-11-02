import type { ReactNode } from "react";
import classes from "./table-card.module.css";
import EmptyState from "./empty-state";

type AppTableProps = {
    headers: string[];
    children: ReactNode;
    isEmpty: boolean;
    emptyTitle?: string;
    emptyDescription?: string;
};

const AppTable = ({
    headers,
    children,
    isEmpty,
    emptyTitle = "لا توجد نتائج",
    emptyDescription = "لا توجد بيانات للعرض",
}: AppTableProps) => {



    if (isEmpty) {
        return (
            <EmptyState
                title={emptyTitle}
                description={emptyDescription} />
        );
    }

    return (
        <div className={classes.tableWrapper}>

            <table className={classes.table}>

                <thead>
                    <tr>
                        {
                            headers.map((header) => (
                                <th key={header}>
                                    {header}
                                </th>))
                        }
                    </tr>
                </thead>

                <tbody>
                    {children}
                </tbody>

            </table>

        </div>
    );
};

export default AppTable;