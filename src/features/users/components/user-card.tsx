import classes from "./user-card.module.css";
import type { UserListItem } from "../types/users.types";
import { formatDate } from "../../../app/utils/formatDate";
import ViewBtn from "../../../components/btns/viewBtn";
import { useNavigate } from "react-router";



type UserCardProps = {
    user: UserListItem;
};





const UserCard = ({ user }: UserCardProps) => {


    const navigate = useNavigate();

    const userCity = user.city ? user.city.name : "--";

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
                    المدينة: {userCity}
                </p>

                <p className={classes.detailItem}>
                    تاريخ الإنشاء: {formatDate(user.createdAt)}
                </p>

                <p className={classes.detailItem}>
                    آخر دخول: {formatDate(user.lastLoginAt)}
                </p>

            </div>

            <ViewBtn
                title="عرض المستخدم"
                onClick={() => navigate(`/users/${user.id}`)} />

        </article>
    );
};
export default UserCard;