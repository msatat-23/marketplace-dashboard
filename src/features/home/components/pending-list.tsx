import classes from "./pending-list.module.css";
import DashboardSectionCard from "./section-card";
import { pendingItems } from "../data/home.data";

export default function DashboardPendingList() {
    return (
        <DashboardSectionCard
            title="بحاجة إلى متابعة"
            subtitle="ملخص سريع للعناصر التي تتطلب إجراء"
        >
            <div className={classes.pendingList}>
                {pendingItems.map((item) => (
                    <div key={item.label} className={classes.pendingItem}>
                        <span className={classes.pendingLabel}>{item.label}</span>
                        <span className={classes.pendingValue}>{item.value}</span>
                    </div>
                ))}
            </div>
        </DashboardSectionCard>
    );
}