import DetailsSectionCard from "../../../components/shared/details-section-card";
import type { StoreApplicationDetails } from "../types/store-application-details.types";
import classes from "./store-application-details-media-card.module.css";

type StoreApplicationDetailsMediaCardProps = {
    application: StoreApplicationDetails;
};

const StoreApplicationDetailsMediaCard = (
    {
        application,
    }: StoreApplicationDetailsMediaCardProps) => {


    return (
        <DetailsSectionCard title="صورة الطلب">
            <div className={classes.wrapper}>
                {
                    application.cardImageUrl
                        ? <img
                            src={application.cardImageUrl}
                            alt={application.name}
                            className={classes.image} />
                        : <div className={classes.empty}>لا توجد صورة</div >
                }
            </div>
        </DetailsSectionCard>
    );
};

export default StoreApplicationDetailsMediaCard;