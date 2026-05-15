import classes from "./bottom-section.module.css";
import DashboardRecentActivity from "./recent-activity";
import DashboardNotes from "./notes";
import { useAppStore } from "../../../app/contexts/app-context/useAppStore";
import DashboardSectionCardBottomSkeleton from "../ui/dashboard-section-card-bottom-skeleton";
import type { DashboardRecentActivityResponse } from "../types/home.api.types";

type DashboardBottomSectionProps = {
    recentActivity?: DashboardRecentActivityResponse[];
};

export default function DashboardBottomSection(
    { recentActivity }: DashboardBottomSectionProps) {

    const { mainPageLoading, mainPageError } = useAppStore();

    if (mainPageLoading)
        return (
            <section className={classes.bottomGrid}>
                <DashboardSectionCardBottomSkeleton />
                <DashboardSectionCardBottomSkeleton />
            </section>);


    if (mainPageError)
        return null;


    if (!recentActivity)
        return null;


    return (
        <section className={classes.bottomGrid}>
            <DashboardRecentActivity recentActivity={recentActivity} />
            <DashboardNotes />
        </section>
    );
}