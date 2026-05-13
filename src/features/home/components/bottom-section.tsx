import classes from "./bottom-section.module.css";
import DashboardRecentActivity from "./recent-activity";
import DashboardNotes from "./notes";

export default function DashboardBottomSection() {
    return (
        <section className={classes.bottomGrid}>
            <DashboardRecentActivity />
            <DashboardNotes />
        </section>
    );
}