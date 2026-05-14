import classes from "./store-applications-mobile-list.module.css";
import type { StoreApplicationListItem } from "../types/store-applications.types";
import StoreApplicationCard from "./store-application-card";

type StoreApplicationsMobileListProps = {
    applications: StoreApplicationListItem[];
};

export default function StoreApplicationsMobileList({
    applications,
}: StoreApplicationsMobileListProps) {
    return (
        <section className={classes.list}>
            {applications.map((application) => (
                <StoreApplicationCard
                    key={application.id}
                    application={application}
                />
            ))}
        </section>
    );
}