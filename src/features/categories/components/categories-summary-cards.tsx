import type { CategoriesSummary } from "../types/categories.types";
import SummaryCards from "../../../components/shared/summary-cards";

type CategoriesSummaryCardsProps = {
    summary: CategoriesSummary;
};

const CategoriesSummaryCards = (
    {
        summary,
    }: CategoriesSummaryCardsProps) => {

    const items = [
        {
            title: "إجمالي التصنيفات",
            value: summary.totalCategories,
        },
        {
            title: "التصنيفات الرئيسية",
            value: summary.rootCategories,
        },
        {
            title: "التصنيفات النشطة",
            value: summary.activeCategories,
        },
        {
            title: "الظاهرة في الرئيسية",
            value: summary.showOnHomeCategories,
        },
    ];

    return (
        <SummaryCards items={items} />
    );
};

export default CategoriesSummaryCards;