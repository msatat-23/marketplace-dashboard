import classes from "./bottom-section.module.css";
import DashboardRecentActivity from "./recent-activity";
import DashboardNotes from "./notes";
import type { DashboardRecentActivityResponse } from "../types/home.api.types";

type DashboardBottomSectionProps = {
    recentActivity?: DashboardRecentActivityResponse[];
};

const DashboardBottomSection = (
    { recentActivity }: DashboardBottomSectionProps) => {




    return (
        <section className={classes.bottomGrid}>
            <DashboardRecentActivity recentActivity={recentActivity} />
            <DashboardNotes />
        </section>
    );
};
export default DashboardBottomSection;