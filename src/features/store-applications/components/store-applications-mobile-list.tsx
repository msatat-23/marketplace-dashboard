import classes from "./store-applications-mobile-list.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationCard from "./store-application-card";
import EmptyState from "../../../components/shared/empty-state";

type StoreApplicationsMobileListProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsMobileList(
    {
        applications,
    }: StoreApplicationsMobileListProps) {


    if (applications.length === 0) {
        return <EmptyState
            title="لاتوجد نتائج"
            description="لم يتم العثور على طلبات متجر مطابقة للفلاتر الحالية." />
    }

    return (
        <section className={classes.list}>
            {
                applications.map((application) => (
                    <StoreApplicationCard
                        key={application.id}
                        application={application} />))
            }
        </section>
    );
};