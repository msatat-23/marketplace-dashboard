import type { UserListItem } from "../types/users.types";
import UsersTableRow from "./users-table-row";
import EmptyState from "../../../components/shared/empty-state";
import AppTable from "../../../components/shared/table-card";
import DesktopOnlyCard from "../../../components/shared/desktop-only-card";

type UsersTableProps = {
    users: UserListItem[];
};

const UsersTable = ({ users }: UsersTableProps) => {

    if (users.length === 0) {

        return <EmptyState
            title="لاتوجد نتائج"
            description="لم يتم العثور على مستخدمين مطابقين للفلاتر الحالية." />;
    }



    return (
        <DesktopOnlyCard>

            <AppTable headers={[
                "المستخدم",
                "الهاتف",
                "الإيميل",
                "الحالة",
                "الدور",
                "المدينة",
                "التحقق",
                "تاريخ الإنشاء",
                "آخر دخول",
                "الإجراءات",
            ]}
                isEmpty={users.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على مستخدمين مطابقين للفلاتر الحالية.">

                {
                    users.map((user) => (
                        <UsersTableRow key={user.id} user={user} />))
                }

            </AppTable>

        </DesktopOnlyCard>
    );
};
export default UsersTable;