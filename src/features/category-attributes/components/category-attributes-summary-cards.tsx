import SummaryCards from "../../../components/shared/summary-cards";
import type { CategoryAttributesSummary } from "../types/category-attributes.types";

type CategoryAttributesSummaryCardsProps = {
    summary: CategoryAttributesSummary;
};

const CategoryAttributesSummaryCards = (
    {
        summary,
    }: CategoryAttributesSummaryCardsProps) => {


    const items = [
        {
            title: "إجمالي الخصائص",
            value: summary.totalAttributes,
        },
        {
            title: "الخصائص النشطة",
            value: summary.activeAttributes,
        },
        {
            title: "الخصائص الإجبارية",
            value: summary.requiredAttributes,
        },
        {
            title: "القابلة للتصفية",
            value: summary.filterableAttributes,
        },
    ];


    return <SummaryCards items={items} />;
};

export default CategoryAttributesSummaryCards;