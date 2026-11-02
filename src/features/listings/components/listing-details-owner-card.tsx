import { useNavigate } from "react-router";
import ViewBtn from "../../../components/btns/viewBtn";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { ListingDetails } from "../types/listing-details.types";


type ListingDetailsOwnerCardProps = {
    listing: ListingDetails;
};

const ListingDetailsOwnerCard = (
    {
        listing,
    }: ListingDetailsOwnerCardProps) => {

    const navigate = useNavigate();


    return (
        <DetailsInfoCard
            title="بيانات المعلن"
            columns={2}
            items={[
                {
                    label: "الاسم الكامل",
                    value: listing.user.fullName,
                },
                {
                    label: "رقم الهاتف",
                    value: listing.user.phone,
                },
                {
                    label: "البريد الإلكتروني",
                    value: listing.user.email || "--",
                },
                {
                    label: "معرّف المستخدم",
                    value: <span dir="ltr">{listing.user.id}</span>,
                    fullWidth: true,
                },
                {
                    label: "عرض المستخدم",
                    value: <ViewBtn
                        title="عرض المستخدم"
                        onClick={() => navigate(`/users/${listing.user.id}`)} />,
                },
            ]} />
    );
};

export default ListingDetailsOwnerCard;