import classes from "./user-card.module.css";
import type { UserListItem } from "../types/users.types";

type UserCardProps = {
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

export default function UserCard({ user }: UserCardProps) {
    return (
        <article className={classes.card}>
            <div className={classes.top}>
                <div className={classes.userInfo}>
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

                    <div>
                        <h3 className={classes.fullName}>{user.fullName}</h3>
                        <p className={classes.userId}>#{user.id.slice(0, 8)}</p>
                    </div>
                </div>

                <span className={`${classes.badge} ${classes[user.status]}`}>
                    {user.status}
                </span>
            </div>

            <div className={classes.details}>
                <p className={classes.detailItem}>الهاتف: {user.phone}</p>
                <p className={classes.detailItem}>الإيميل: {user.email || "--"}</p>
                <p className={classes.detailItem}>الدور: {user.role}</p>
                <p className={classes.detailItem}>المدينة: {user.cityName || "--"}</p>
                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(user.createdAt)}
                </p>
                <p className={classes.detailItem}>
                    آخر دخول: {formatDate(user.lastLoginAt)}
                </p>
            </div>

            <button type="button" className={classes.viewButton}>
                عرض المستخدم
            </button>
        </article>
    );
}