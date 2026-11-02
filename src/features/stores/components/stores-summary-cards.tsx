import type { StoresSummary } from "../types/stores.types";
import SummaryCards from "../../../components/shared/summary-cards";

type StoresSummaryCardsProps = {
    summary: StoresSummary;
};

const StoresSummaryCards = (
    {
        summary
    }: StoresSummaryCardsProps) => {

    const items = [
        {
            title: "إجمالي المتاجر",
            value: summary.totalStores,
        },
        {
            title: "المتاجر النشطة",
            value: summary.activeStores,
        },
        {
            title: "المتاجر المعلقة",
            value: summary.pendingStores,
        },
        {
            title: "المتاجر الموثقة",
            value: summary.verifiedStores,
        },
    ];

    return (
        <SummaryCards items={items} />
    );
};

export default StoresSummaryCards;