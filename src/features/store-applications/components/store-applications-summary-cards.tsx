import type { StoreApplicationsSummary } from "../types/store-applications.types";
import SummaryCards from "../../../components/shared/summary-cards";

type StoreApplicationsSummaryCardsProps = {
    summary: StoreApplicationsSummary;
};

export default function StoreApplicationsSummaryCards(
    {
        summary,
    }: StoreApplicationsSummaryCardsProps) {

    const items = [
        {
            title: "إجمالي الطلبات",
            value: summary.totalApplications,
        },
        {
            title: "بانتظار المراجعة",
            value: summary.pendingApplications,
        },
        {
            title: "تمت الموافقة",
            value: summary.approvedApplications,
        },
        {
            title: "تحتاج تعديلات",
            value: summary.needsChangesApplications,
        },
    ];

    return (
        <SummaryCards items={items} />
    );
}