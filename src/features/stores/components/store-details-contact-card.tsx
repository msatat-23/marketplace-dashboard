import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreDetails } from "../types/store-details.types";

type StoreDetailsContactCardProps = {
    store: StoreDetails;
};

const StoreDetailsContactCard = (
    {
        store,
    }: StoreDetailsContactCardProps) => {


    return (
        <DetailsInfoCard
            title="بيانات التواصل"
            columns={2}
            items={[
                {
                    label: "رقم هاتف المتجر",
                    value: store.phone
                        ? <span dir="ltr">{store.phone}</span>
                        : "--",
                },
                {
                    label: "واتساب",
                    value: store.whatsapp
                        ? <span dir="ltr">{store.whatsapp}</span>
                        : "--"
                    ,
                },
                {
                    label: "البريد الإلكتروني",
                    value: store.email || "--",
                },
                {
                    label: "العنوان",
                    value: store.address || "--",
                    fullWidth: true,
                },
            ]} />
    );
};

export default StoreDetailsContactCard;