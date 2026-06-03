import SummaryCards from "../../../components/shared/summary-cards";
import type { CategoryAttributeOptionsSummary } from "../types/category-attribute-options.types";

type CategoryAttributeOptionsSummaryCardsProps = {
    summary: CategoryAttributeOptionsSummary;
};

const CategoryAttributeOptionsSummaryCards = (
    {
        summary,
    }: CategoryAttributeOptionsSummaryCardsProps) => {

    const items = [
        {
            title: "إجمالي الخيارات",
            value: summary.totalOptions
        },
        {
            title: "الخيارات النشطة",
            value: summary.activeOptions
        },
    ];

    return <SummaryCards items={items} />;
};

export default CategoryAttributeOptionsSummaryCards;