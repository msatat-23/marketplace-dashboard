import { formatDate } from "../../../app/utils/formatDate";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { UserDetails } from "../types/user-details.types";




type UserDetailsActivityCardProps = {
    user: UserDetails;
}


const UserDetailsActivityCard = (
    {
        user,
    }: UserDetailsActivityCardProps) => {



    return (
        <DetailsInfoCard
            title="النشاط"
            columns={2}
            items={[
                {
                    label: "تاريخ إنشاء الحساب",
                    value: formatDate(user.createdAt),
                },
                {
                    label: "آخر تسجيل دخول",
                    value: formatDate(user.lastLoginAt),
                },
            ]} />
    );
};
export default UserDetailsActivityCard;