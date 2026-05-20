import classes from "./users-table.module.css";
import type { UserListItem } from "../types/users.types";
import UsersTableRow from "./users-table-row";
import EmptyState from "../../../components/shared/empty-state";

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
        <div className={classes.tableWrapper}>
            <table className={classes.table}>
                <thead>
                    <tr>
                        <th>المستخدم</th>
                        <th>الهاتف</th>
                        <th>الإيميل</th>
                        <th>الحالة</th>
                        <th>الدور</th>
                        <th>المدينة</th>
                        <th>التحقق</th>
                        <th>تاريخ الإنشاء</th>
                        <th>آخر دخول</th>
                        <th>الإجراءات</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        users.map((user) => (
                            <UsersTableRow key={user.id} user={user} />))
                    }
                </tbody>
            </table>
        </div>
    );
};
export default UsersTable;