import classes from "./users-mobile.list.module.css";
import type { UserListItem } from "../types/users.types";
import UserCard from "./user-card";


type UsersMobileListProps = {
    users: UserListItem[];
};


const UsersMobileList = ({ users }: UsersMobileListProps) => {

    if (users.length === 0) {
        return (
            <div className={classes.emptyState}>
                <h3>لا توجد نتائج</h3>

                <p>
                    لم يتم العثور على مستخدمين مطابقين للفلاتر الحالية.
                </p>
            </div>
        );
    }

    
    return (
        <section className={classes.list}>
            {
                users.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))
            }
        </section>
    );

};
export default UsersMobileList;