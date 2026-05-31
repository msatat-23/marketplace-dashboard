import { useNavigate } from "react-router";
import classes from "./users-table-row.module.css";
import type { UserListItem } from "../types/users.types";
import ViewBtn from "../../../components/btns/viewBtn";
import { formatDate } from "../../../app/utils/formatDate";

type UsersTableRowProps = {
    user: UserListItem;
};


const UsersTableRow = (
    {
        user
    }: UsersTableRowProps) => {

    const navigate = useNavigate();

    const userCity = user.city ? user.city.name : "--";

    return (
        <tr>
            <td>
                <div className={classes.userCell}>
                    <p className={classes.fullName}>{user.fullName}</p>
                </div>
            </td>

            <td dir="ltr">{user.phone}</td>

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

            <td>{userCity}</td>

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
                <ViewBtn
                    title="عرض"
                    onClick={() => navigate(`/users/${user.id}`)}
                />
            </td>
        </tr>
    );
};

export default UsersTableRow;