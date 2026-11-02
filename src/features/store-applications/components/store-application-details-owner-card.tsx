import { useNavigate } from "react-router";
import ViewBtn from "../../../components/btns/viewBtn";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type StoreApplicationDetailsOwnerCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsOwnerCard = (
    {
        application,
    }: StoreApplicationDetailsOwnerCardProps) => {

    const navigate = useNavigate();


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
                {
                    label: "عرض المستخدم",
                    value: <ViewBtn
                        title="عرض المستخدم"
                        onClick={() => navigate(`/users/${application.user.id}`)} />,
                },
            ]} />
    );
};

export default StoreApplicationDetailsOwnerCard;