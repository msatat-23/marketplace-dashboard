import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { UserDetails } from "../types/user-details.types";

type UserDetailsVerificationCardProps = {
    user: UserDetails;
};

const UserDetailsVerificationCard = (
    {
        user,
    }: UserDetailsVerificationCardProps) => {


    return (
        <DetailsInfoCard
            title="التحقق"
            columns={2}
            items={[
                {
                    label: "تحقق الهاتف",
                    value: user.phoneVerified ? "نعم" : "لا",
                },
                {
                    label: "تحقق البريد الإلكتروني",
                    value: user.emailVerified ? "نعم" : "لا",
                },
            ]} />
    );
};
export default UserDetailsVerificationCard;