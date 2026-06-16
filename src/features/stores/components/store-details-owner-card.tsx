import { useNavigate } from "react-router";
import ViewBtn from "../../../components/btns/viewBtn";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreDetails } from "../types/store-details.types";

type StoreDetailsOwnerCardProps = {
    store: StoreDetails;
};

const StoreDetailsOwnerCard = (
    {
        store,
    }: StoreDetailsOwnerCardProps) => {

    const navigate = useNavigate();

    return (
        <DetailsInfoCard
            title="بيانات المالك"
            columns={2}
            items={[
                {
                    label: "اسم المالك",
                    value: store.user.fullName,
                },
                {
                    label: "رقم هاتف المالك",
                    value: <span dir="ltr">{store.user.phone}</span>,
                },
                {
                    label: "البريد الإلكتروني للمالك",
                    value: store.user.email || "--",
                },
                {
                    label: "معرّف المستخدم",
                    value: <span dir="ltr">{store.user.id}</span>,
                    fullWidth: true,
                },
                {
                    label: "عرض المستخدم",
                    value: <ViewBtn
                        title="عرض المستخدم"
                        onClick={() => navigate(`/users/${store.user.id}`)} />,
                },
            ]} />
    );
};

export default StoreDetailsOwnerCard;