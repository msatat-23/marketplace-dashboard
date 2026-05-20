import classes from "./user-card.module.css";
import type { UserListItem } from "../types/users.types";


type UserCardProps = {
    user: UserListItem;
};



const dateFormatter = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
});

const UserCard = ({ user }: UserCardProps) => {


    const formatDate = (value: string | null) => {

        if (!value) return "--";

        return dateFormatter.format(new Date(value));

    };



    return (
        <article className={classes.card}>

            <div className={classes.top}>

                <div className={classes.userInfo}>
                    <h3 className={classes.fullName}>
                        {user.fullName}
                    </h3>
                </div>

                <span className={`${classes.badge} ${classes[user.status]}`}>
                    {user.status}
                </span>

            </div>

            <div className={classes.details}>

                <p className={`${classes.detailItem} ${classes.phoneSyntax}`}>
                    الهاتف:
                    <span dir="ltr">{user.phone}</span>
                </p>

                <p className={classes.detailItem}>
                    الإيميل: {user.email || "--"}
                </p>

                <p className={classes.detailItem}>
                    الدور: {user.role}
                </p>

                <p className={classes.detailItem}>
                    المدينة: {user.city.name || "--"}
                </p>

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
};
export default UserCard;