import type { UserListItem } from "../types/users.types";
import UserCard from "./user-card";
import EmptyState from "../../../components/shared/empty-state";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";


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
        <MobileOnlyCard>

            <MobileList>
                {
                    users.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))
                }
            </MobileList>

        </MobileOnlyCard>
    );

};
export default UsersMobileList;