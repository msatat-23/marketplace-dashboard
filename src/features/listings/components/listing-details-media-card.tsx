import DetailsSectionCard from "../../../components/shared/details-section-card";
import type { ListingDetails } from "../types/listing-details.types";
import classes from "./listing-details-media-card.module.css";

type ListingDetailsMediaCardProps = {
    listing: ListingDetails;
};

const ListingDetailsMediaCard = (
    {
        listing,
    }: ListingDetailsMediaCardProps) => {


    return (
        <DetailsSectionCard title="صور الإعلان">

            <div className={classes.grid}>

                {
                    listing.listingImages.length > 0
                        ? listing.listingImages.map((image) => (
                            <div
                                key={image.id}
                                className={classes.item} >

                                <img
                                    src={image.imageUrl}
                                    alt={listing.title}
                                    className={classes.image} />

                                {
                                    image.isCover
                                        ? <span className={classes.coverBadge}>
                                            الصورة الرئيسية
                                        </span>
                                        : null
                                }

                            </div>))
                        : <div className={classes.empty}>
                            لا توجد صور
                        </div>
                }

            </div>

        </DetailsSectionCard>
    );
};

export default ListingDetailsMediaCard;