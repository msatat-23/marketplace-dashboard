import DetailsInfoCard from "../../../components/shared/details-info-card";
import type {
    ListingDetails,
    ListingDetailsAttributeValue,
} from "../types/listing-details.types";

type ListingDetailsAttributesCardProps = {
    listing: ListingDetails;
};

const getAttributeValueLabel = (
    attributeValue: ListingDetailsAttributeValue
) => {
    if (attributeValue.valueText !== null) {
        return attributeValue.valueText;
    }

    if (attributeValue.valueInt !== null) {
        return String(attributeValue.valueInt);
    }

    if (attributeValue.valueDecimal !== null) {
        return String(attributeValue.valueDecimal);
    }

    if (attributeValue.valueBoolean !== null) {
        return attributeValue.valueBoolean ? "نعم" : "لا";
    }

    if (attributeValue.valueDate !== null) {
        return attributeValue.valueDate;
    }

    if (attributeValue.categoryAttributeOption) {
        return attributeValue.categoryAttributeOption.name;
    }

    if (attributeValue.selectedOptions.length > 0) {
        return attributeValue.selectedOptions
            .map((item) => item.option.name)
            .join("، ");
    }

    if (attributeValue.referenceId) {
        return attributeValue.referenceId;
    }

    return "--";
};

const ListingDetailsAttributesCard = ({
    listing,
}: ListingDetailsAttributesCardProps) => {
    return (
        <DetailsInfoCard
            title="خصائص الإعلان"
            columns={2}
            items={
                listing.listingAttributeValues.length > 0
                    ? listing.listingAttributeValues.map((item) => ({
                        label: item.categoryAttribute.name,
                        value: getAttributeValueLabel(item),
                    }))
                    : [
                        {
                            label: "الخصائص",
                            value: "لا توجد خصائص مسجلة لهذا الإعلان",
                            fullWidth: true,
                        },
                    ]
            }
        />
    );
};

export default ListingDetailsAttributesCard;