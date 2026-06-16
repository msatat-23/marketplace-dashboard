import DetailsInfoCard from "../../../components/shared/details-info-card";
import type {
    ListingDetails,
    ListingDetailsAttributeValue,
} from "../types/listing-details.types";

type ListingDetailsAttributesCardProps = {
    listing: ListingDetails;
};

const isInteger = (value: string): boolean => {
    return /^\d+$/.test(value.replace(/\s+/g, ""));
};

const getAttributeValueLabel = (
    attributeValue: ListingDetailsAttributeValue
) => {
    if (attributeValue.valueText !== null) {
        const val = attributeValue.valueText;
        if (val.trim())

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
        return attributeValue.categoryAttributeOption.value;
    }

    if (attributeValue.listingAttributeValueOptions?.length > 0) {
        return attributeValue.listingAttributeValueOptions
            .map((item) => item.option.value)
            .join("، ");
    }

    if (attributeValue.reference?.name) {
        return attributeValue.reference.name;
    }

    if (attributeValue.referenceId) {
        return attributeValue.referenceId;
    }

    return "--";
};

const ListingDetailsAttributesCard = (
    {
        listing,
    }: ListingDetailsAttributesCardProps) => {




    const items = listing.listingAttributeValues.length > 0
        ? listing.listingAttributeValues.map((item) => {
            const value = getAttributeValueLabel(item);

            const isNumber = isInteger(
                typeof value === "string" ? value : ""
            );

            return {
                label: item.categoryAttribute.name,
                value: isNumber ? (
                    <span key={item.id} style={{ direction: "ltr" }} >
                        {value}
                    </span>
                ) : (
                    value
                ),
            };
        })
        : [
            {
                label: "الخصائص",
                value: "لا توجد خصائص مسجلة لهذا الإعلان",
                fullWidth: true,
            },
        ];


    console.log(items)
    return (
        <DetailsInfoCard
            title="خصائص الإعلان"
            columns={2}
            items={items} />
    );
};

export default ListingDetailsAttributesCard;