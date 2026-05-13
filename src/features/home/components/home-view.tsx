import classes from "./home-view.module.css";
import DashboardHeroSection from "./hero-section";
import DashboardStatsGrid from "./stats-grid";
import DashboardChartsSection from "./charts-section";
import DashboardSecondarySection from "./secondary-section";
import DashboardBottomSection from "./bottom-section";

export default function DashboardHomeView() {
    return (
        <section className={classes.homePage}>
            <DashboardHeroSection />
            <DashboardStatsGrid />
            <DashboardChartsSection />
            <DashboardSecondarySection />
            <DashboardBottomSection />
        </section>
    );
}