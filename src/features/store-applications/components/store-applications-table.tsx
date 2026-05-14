import classes from "./store-applications-table.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationsTableRow from "./store-applications-table-row";

type StoreApplicationsTableProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsTable({
    applications,
}: StoreApplicationsTableProps) {
    return (
        <div className={classes.tableWrapper}>
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>الطلب</th>
                        <th>مقدم الطلب</th>
                        <th>المدينة</th>
                        <th>الحالة</th>
                        <th>تاريخ الإنشاء</th>
                        <th>تاريخ الإرسال</th>
                        <th>تاريخ المراجعة</th>
                        <th>الإجراء</th>
                    </tr>
                </thead>

                <tbody>
                    {applications.map((application) => (
                        <StoreApplicationsTableRow
                            key={application.id}
                            application={application}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}