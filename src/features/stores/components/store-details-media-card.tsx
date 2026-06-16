import DetailsSectionCard from "../../../components/shared/details-section-card";
import type { StoreDetails } from "../types/store-details.types";
import classes from "./store-details-media-card.module.css";

type StoreDetailsMediaCardProps = {
    store: StoreDetails;
};

type MediaItemProps = {
    title: string;
    imageUrl: string | null;
};

const MediaItem = (
    {
        title,
        imageUrl
    }: MediaItemProps) => {



    return (
        <div className={classes.item}>

            <span className={classes.label}>
                {title}
            </span>

            {
                imageUrl
                    ? <img
                        src={imageUrl}
                        alt={title}
                        className={classes.image}
                    />
                    : <div className={classes.empty}>لا توجد صورة</div>
            }

        </div>
    );
};

const StoreDetailsMediaCard = (
    {
        store,
    }: StoreDetailsMediaCardProps) => {



    return (
        <DetailsSectionCard title="الصور">

            <div className={classes.grid}>

                <MediaItem
                    title="صورة البطاقة"
                    imageUrl={store.cardImageUrl} />

                <MediaItem
                    title="الشعار"
                    imageUrl={store.logoUrl} />

                <MediaItem
                    title="صورة الغلاف"
                    imageUrl={store.coverUrl} />

            </div>

        </DetailsSectionCard>
    );
};

export default StoreDetailsMediaCard;