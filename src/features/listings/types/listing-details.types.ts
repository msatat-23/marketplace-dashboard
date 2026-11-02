import type { ListingStatus, SellerType } from "./listings.types";

export type CarModelType = {
    id: string;
    name: string;
};


export type ListingDetailsCategory = {
    id: string;
    name: string;
    carModel: CarModelType
};

export type ListingDetailsUser = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
};

export type ListingDetailsStore = {
    id: string;
    name: string;
    status: string;
} | null;

export type ListingDetailsStoreCategory = {
    id: string;
    name: string;
} | null;

export type ListingDetailsImage = {
    id: string;
    imageUrl: string;
    sortOrder: number;
    isCover: boolean;
};

export type ListingDetailsAttributeOption = {
    id: string;
    value: string;
};

export type ListingDetailsSelectedOption = {
    id: string;
    option: ListingDetailsAttributeOption;
};

export type ListingDetailsCategoryAttribute = {
    id: string;
    name: string;
    dataType: string;
};

export type ListingDetailsAttributeValue = {
    id: string;
    categoryAttributeId: string;
    categoryAttribute: ListingDetailsCategoryAttribute;
    categoryAttributeOption: ListingDetailsAttributeOption | null;
    listingAttributeValueOptions: ListingDetailsSelectedOption[];
    valueText: string | null;
    valueInt: number | null;
    valueDecimal: number | null;
    valueBoolean: boolean | null;
    valueDate: string | null;
    optionId: string | null;
    referenceId: string | null;
    reference: {
        id: string;
        name: string;
        categoryId?: string;
    } | null;
};

export type ListingDetails = {
    id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    sellerType: SellerType;
    status: ListingStatus;
    video: string | null;
    condition: string;
    phone: string | null;
    whatsapp: string | null;
    publishedAt: string | null;
    approvedAt: string | null;
    reviewedAt: string | null;
    reviewedByAdminId: string | null;
    rejectionReason: string | null;
    adminNotes: string | null;
    createdAt: string;
    updatedAt: string;
    category: ListingDetailsCategory;
    user: ListingDetailsUser;
    store: ListingDetailsStore;
    storeCategory: ListingDetailsStoreCategory;
    listingImages: ListingDetailsImage[];
    listingAttributeValues: ListingDetailsAttributeValue[];
};