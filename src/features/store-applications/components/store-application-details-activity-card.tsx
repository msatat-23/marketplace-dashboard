import { formatDate } from "../../../app/utils/formatDate";
import DetailsInfoCard from "../../../components/shared/details-info-card";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type StoreApplicationDetailsActivityCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsActivityCard = (
    {
        application,
    }: StoreApplicationDetailsActivityCardProps) => {


    return (
        <DetailsInfoCard
            title="النشاط"
            columns={2}
            items={[
                {
                    label: "تاريخ الإنشاء",
                    value: formatDate(application.createdAt),
                },
                {
                    label: "تاريخ الإرسال",
                    value: formatDate(application.submittedAt),
                },
                {
                    label: "تاريخ الموافقة",
                    value: formatDate(application.approvedAt),
                },
                {
                    label: "آخر تحديث",
                    value: formatDate(application.updatedAt),
                },
            ]}
        />
    );
};

export default StoreApplicationDetailsActivityCard;