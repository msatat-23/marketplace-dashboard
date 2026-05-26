import classes from "./home-skeleton.module.css";
import DashboardHeroSection from "../components/hero-section";
import DashboardSectionCardBottomSkeleton from "./dashboard-section-card-bottom-skeleton";
import DashboardSectionCardSkeleton from "./dashboard-section-card-skeleton";
import StatSkeletonContainer from "./stat-skeleton";





const HomeSkeleton = () => {



    const statsNum = Array.from({ length: 4 }, (_, index) => index);




    return <div className={classes.homePage}>

        <DashboardHeroSection />

        <section className={classes.statsGrid}>
            {
                statsNum.map((stat) =>
                    <StatSkeletonContainer key={stat} />)
            }
        </section>

        <section className={classes.mainGrid}>

            <DashboardSectionCardSkeleton />
            <DashboardSectionCardSkeleton />

        </section>

        <section className={classes.secondaryGrid}>

            <DashboardSectionCardSkeleton />
            <DashboardSectionCardSkeleton />

        </section>

        <section className={classes.bottomGrid}>
            <DashboardSectionCardBottomSkeleton />
            <DashboardSectionCardBottomSkeleton />
        </section>

    </div>

};
export default HomeSkeleton;