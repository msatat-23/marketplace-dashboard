import type { ListingStatus, SellerType } from "../types/listings.types";

export const getListingStatusLabel = (status: ListingStatus) => {
    switch (status) {
        case "PENDING":
            return "معلق";
        case "PUBLISHED":
            return "منشور";
        case "REJECTED":
            return "مرفوض";
        case "SOLDOUT":
            return "مباع";
        default:
            return status;
    }
};

export const getSellerTypeLabel = (sellerType: SellerType) => {
    switch (sellerType) {
        case "USER":
            return "مستخدم";
        case "STORE":
            return "متجر";
        default:
            return sellerType;
    }
};