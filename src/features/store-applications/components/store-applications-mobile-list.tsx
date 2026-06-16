import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationCard from "./store-application-card";
import MobileList from "../../../components/shared/mobile-list";
import MobileOnlyCard from "../../../components/shared/mobile-only-card";

type StoreApplicationsMobileListProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsMobileList(
    {
        applications,
    }: StoreApplicationsMobileListProps) {



    return (
        <MobileOnlyCard>

            <MobileList
                isEmpty={applications.length === 0}
                emptyTitle="لاتوجد نتائج"
                emptyDescription="لم يتم العثور على طلبات متجر مطابقة للفلاتر الحالية.">
                {
                    applications.map((application) => (
                        <StoreApplicationCard
                            key={application.id}
                            application={application} />))
                }
            </MobileList>

        </MobileOnlyCard>
    );
};