import classes from "./users-table-row.module.css";
import type { UserListItem } from "../types/users.types";

type UsersTableRowProps = {
    user: UserListItem;
};

const dateFormatter = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
});

const UsersTableRow = ({ user }: UsersTableRowProps) => {


    const formatDate = (value: string | null) => {

        if (!value) return "--";

        return dateFormatter.format(new Date(value));

    };


    return (
        <tr>

            <td>
                <div className={classes.userCell}>
                    <p className={classes.fullName}>{user.fullName}</p>
                </div>
            </td>

            <td dir="ltr">
                {user.phone}
            </td>

            <td>
                {user.email || "--"}
            </td>

            <td>
                <span className={`${classes.badge} ${classes[user.status]}`}>
                    {user.status}
                </span>
            </td>

            <td>
                <span className={`${classes.badge} ${classes.roleBadge}`}>
                    {user.role}
                </span>
            </td>

            <td>
                {user.city.name || "--"}
            </td>

            <td>
                <div className={classes.verificationCell}>

                    <span className={classes.verificationItem}>
                        هاتف: {user.phoneVerified ? "نعم" : "لا"}
                    </span>

                    <span className={classes.verificationItem}>
                        إيميل: {user.emailVerified ? "نعم" : "لا"}
                    </span>

                </div>
            </td>

            <td>
                {formatDate(user.createdAt)}
            </td>
            <td>
                {formatDate(user.lastLoginAt)}
            </td>

            <td>
                <button type="button" className={classes.viewButton}>
                    عرض
                </button>
            </td>
        </tr>
    );
};
export default UsersTableRow;