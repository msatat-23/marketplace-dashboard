import classes from "./users-table-row.module.css";
import type { UserListItem } from "../types/users.types";

type UsersTableRowProps = {
    user: UserListItem;
};

const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(" ").filter(Boolean);

    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0][0].toUpperCase();

    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

const formatDate = (value: string | null) => {
    if (!value) return "--";

    return new Intl.DateTimeFormat("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
    }).format(new Date(value));
};

export default function UsersTableRow({ user }: UsersTableRowProps) {
    return (
        <tr>
            <td>
                <div className={classes.userCell}>
                    <div className={classes.avatar}>
                        {user.avatarUrl ? (
                            <img
                                src={user.avatarUrl}
                                alt={user.fullName}
                                className={classes.avatarImage}
                            />
                        ) : (
                            getInitials(user.fullName)
                        )}
                    </div>

                    <div className={classes.userInfo}>
                        <p className={classes.fullName}>{user.fullName}</p>
                        <span className={classes.userId}>#{user.id.slice(0, 8)}</span>
                    </div>
                </div>
            </td>

            <td>{user.phone}</td>
            <td>{user.email || "--"}</td>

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

            <td>{user.cityName || "--"}</td>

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

            <td>{formatDate(user.createdAt)}</td>
            <td>{formatDate(user.lastLoginAt)}</td>

            <td>
                <button type="button" className={classes.viewButton}>
                    عرض
                </button>
            </td>
        </tr>
    );
}