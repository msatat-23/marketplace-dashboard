import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type StoreApplicationDetailsOverviewCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsOverviewCard = (
    {
        application,
    }: StoreApplicationDetailsOverviewCardProps) => {


    return (
        <DetailsInfoCard
            title="البيانات الأساسية"
            columns={2}
            items={[
                {
                    label: "اسم المتجر",
                    value: application.name,
                },
                {
                    label: "نوع المتجر",
                    value: application.storeType,
                },
                {
                    label: "المدينة",
                    value: application.city?.name || "--",
                },
                {
                    label: "الحالة الحالية",
                    value: application.status,
                },
                {
                    label: "البريد الإلكتروني",
                    value: application.email || "--",
                },
                {
                    label: "معرّف الطلب",
                    value: <span dir="ltr">{application.id}</span>,
                },
                {
                    label: "الوصف",
                    value: application.description || "--",
                    fullWidth: true,
                },
            ]} />

    );
};

export default StoreApplicationDetailsOverviewCard;