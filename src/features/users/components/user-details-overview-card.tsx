import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { UserDetails } from "../types/user-details.types";

type UserDetailsOverviewCardProps = {
    user: UserDetails;
};

const UserDetailsOverviewCard = (
    {
        user,
    }: UserDetailsOverviewCardProps) => {



    return (
        <DetailsInfoCard
            title="البيانات الأساسية"
            columns={2}
            items={[
                {
                    label: "الاسم الكامل",
                    value: user.fullName,
                },
                {
                    label: "رقم الهاتف",
                    value: <span dir="ltr">{user.phone}</span>,
                },
                {
                    label: "البريد الإلكتروني",
                    value: user.email || "--",
                },
                {
                    label: "المدينة",
                    value: user.city?.name || "--",
                },
                {
                    label: "الدور الحالي",
                    value: user.role,
                },
                {
                    label: "الحالة الحالية",
                    value: user.status,
                },
            ]} />
    );
};
export default UserDetailsOverviewCard;