import classes from "./store-applications-table.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationsTableRow from "./store-applications-table-row";
import EmptyState from "../../../components/shared/empty-state";

type StoreApplicationsTableProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsTable(
    {
        applications,
    }: StoreApplicationsTableProps) {


    if (applications.length === 0) {
        return <EmptyState
            title="لاتوجد نتائج"
            description="لم يتم العثور على طلبات متجر مطابقة للفلاتر الحالية." />
    }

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
                    {
                        applications.map((application) => (
                            <StoreApplicationsTableRow
                                key={application.id}
                                application={application} />))
                    }
                </tbody>

            </table>

        </div>
    );
}