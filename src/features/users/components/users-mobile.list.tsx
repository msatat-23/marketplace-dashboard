import classes from "./users-mobile.list.module.css";
import type { UserListItem } from "../types/users.types";
import UserCard from "./user-card";
import EmptyState from "../../../components/shared/empty-state";


type UsersMobileListProps = {
    users: UserListItem[];
};


const UsersMobileList = ({ users }: UsersMobileListProps) => {


    
    if (users.length === 0) {

        return <EmptyState
            title="لاتوجد نتائج"
            description="  لم يتم العثور على مستخدمين مطابقين للفلاتر الحالية." />;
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