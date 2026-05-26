import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationsTableRow from "./store-applications-table-row";
import AppTable from "../../../components/shared/table-card";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";

type StoreApplicationsTableProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsTable(
    {
        applications,
    }: StoreApplicationsTableProps) {




    return (
        <DesktopOnlyCard>

            <AppTable
                headers={[
                    "الطلب",
                    "مقدم الطلب",
                    "المدينة",
                    "الحالة",
                    "تاريخ الإنشاء",
                    "تاريخ الإرسال",
                    "تاريخ المراجعة",
                    "الإجراء"
                ]}
                isEmpty={applications.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على طلبات متجر مطابقة للفلاتر الحالية.">
                {
                    applications.map((application) => (
                        <StoreApplicationsTableRow
                            key={application.id}
                            application={application} />))
                }
            </AppTable>

        </DesktopOnlyCard>
    );
}