import type { UsersSummary } from "../types/users.types";
import SummaryCards from "../../../components/shared/summary-cards";

type UsersSummaryCardsProps = {
    summary: UsersSummary;
};

export default function UsersSummaryCards({
    summary,
}: UsersSummaryCardsProps) {


    const items = [
        {
            title: "إجمالي المستخدمين",
            value: summary.totalUsers,
        },
        {
            title: "المستخدمون النشطون",
            value: summary.activeUsers,
        },
        {
            title: "المستخدمون المعلقون",
            value: summary.pendingUsers,
        },
        {
            title: "المستخدمون الموقوفون",
            value: summary.suspendedUsers,
        },
    ];

    return (
        <SummaryCards items={items} />
    );
}