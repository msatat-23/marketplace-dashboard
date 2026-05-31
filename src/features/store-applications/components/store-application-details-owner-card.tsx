import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type StoreApplicationDetailsOwnerCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsOwnerCard = ({
    application,
}: StoreApplicationDetailsOwnerCardProps) => {
    return (
        <DetailsInfoCard
            title="بيانات مقدم الطلب"
            columns={2}
            items={[
                {
                    label: "الاسم الكامل",
                    value: application.user.fullName,
                },
                {
                    label: "رقم الهاتف",
                    value: <span dir="ltr">{application.user.phone}</span>,
                },
                {
                    label: "البريد الإلكتروني",
                    value: application.user.email || "--",
                },
                {
                    label: "معرّف المستخدم",
                    value: <span dir="ltr">{application.user.id}</span>,
                    fullWidth: true,
                },
            ]}
        />
    );
};

export default StoreApplicationDetailsOwnerCard;