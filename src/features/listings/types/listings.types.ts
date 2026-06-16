
export type ListingStatus =
    | "PENDING"
    | "PUBLISHED"
    | "REJECTED"
    | "SOLDOUT";

export type SellerType =
    | "USER"
    | "STORE";

export type CarModelType = {
    id: string;
    name: string;
};

export type ListingCategory = {
    id: string;
    name: string;
    carModel: CarModelType
};

export type ListingUser = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
};

export type ListingStore = {
    id: string;
    name: string;
    status: string;
};

export type ListingImage = {
    id: string;
    imageUrl: string;
    sortOrder: number;
    isCover: boolean;
};

export type ListingListItem = {
    id: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    sellerType: SellerType;
    status: ListingStatus;
    phone: string | null;
    whatsapp: string | null;
    createdAt: string;
    publishedAt: string | null;
    category: ListingCategory;
    user: ListingUser;
    store: ListingStore | null;
    listingImages: ListingImage[];
};

export type ListingsSummary = {
    totalListings: number;
    pendingListings: number;
    publishedListings: number;
    rejectedListings: number;
    soldOutListings: number;
    userListings: number;
    storeListings: number;
};

export type ListingsFilters = {
    search: string;
    status: ListingStatus | "ALL";
    sellerType: SellerType | "ALL";
    sortBy: "createdAt" | "title" | "price" | "status";
    sortOrder: "asc" | "desc";
};

export type ListingsPagination = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type ListingsListResponse = {
    items: ListingListItem[];
    pagination: ListingsPagination;
};

export type ListingsPageData = {
    listings: ListingListItem[];
    pagination: ListingsPagination;
    summary: ListingsSummary;
};