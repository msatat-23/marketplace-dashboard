import type { UserListItem } from "../types/users.types";
import UserCard from "./user-card";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";


type UsersMobileListProps = {
    users: UserListItem[];
};


const UsersMobileList = ({ users }: UsersMobileListProps) => {



    return (
        <MobileOnlyCard>

            <MobileList
                isEmpty={users.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على مستخدمين مطابقين للفلاتر الحالية.">
                {
                    users.map((user) => (
                        <UserCard key={user.id} user={user} />))
                }
            </MobileList>

        </MobileOnlyCard>
    );

};
export default UsersMobileList;