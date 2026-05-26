import classes from "./pending-list.module.css";
import DashboardSectionCard from "./section-card";
import type { DashboardAttentionResponse } from "../types/home.api.types";

type DashboardPendingListProps = {
    attention?: DashboardAttentionResponse
};

const DashboardPendingList = (
    { attention }: DashboardPendingListProps) => {

    const items = [
        {
            label: "طلبات متاجر بانتظار المراجعة",
            value: attention?.pendingStoreApplications,
        },
        {
            label: "إعلانات بانتظار النشر",
            value: attention?.pendingListings,
        },
        {
            label: "مستخدمون بحاجة مراجعة",
            value: attention?.pendingUsers,
        },
        {
            label: "إشعارات غير مقروءة",
            value: attention?.unreadNotifications,
        },
    ];

    return (
        <DashboardSectionCard
            title="بحاجة إلى متابعة"
            subtitle="ملخص سريع للعناصر التي تتطلب إجراء"
        >
            <div className={classes.pendingList}>
                {
                    items.map((item) => (
                        <div key={item.label} className={classes.pendingItem}>
                            <span className={classes.pendingLabel}>{item.label}</span>
                            <span className={classes.pendingValue}>{item.value}</span>
                        </div>
                    ))
                }
            </div>
        </DashboardSectionCard>
    );
};
export default DashboardPendingList;