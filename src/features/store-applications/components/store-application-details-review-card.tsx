import DetailsInfoCard from "../../../components/shared/details-info-card";
import { formatDate } from "../../../app/utils/formatDate";
import type { StoreApplicationDetails } from "../types/store-application-details.types";

type StoreApplicationDetailsReviewCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsReviewCard = (
    {
        application,
    }: StoreApplicationDetailsReviewCardProps) => {


    return (
        <DetailsInfoCard
            title="بيانات المراجعة"
            columns={2}
            items={[
                {
                    label: "تمت المراجعة بواسطة",
                    value: application.reviewedByAdminId || "--",
                },
                {
                    label: "تاريخ المراجعة",
                    value: formatDate(application.reviewedAt),
                },
                {
                    label: "ملاحظات الإدارة",
                    value: application.adminNotes || "--",
                    fullWidth: true,
                },
                {
                    label: "سبب الرفض",
                    value: application.rejectionReason || "--",
                    fullWidth: true,
                },
            ]} />
    );
};

export default StoreApplicationDetailsReviewCard;