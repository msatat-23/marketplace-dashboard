export type StoreApplicationDetailsStatus =
    | "DRAFT"
    | "PENDING"
    | "NEEDS_CHANGES"
    | "APPROVED"
    | "REJECTED"
    | "CANCELLED";

export type StoreApplicationDetailsUser = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
};

export type StoreApplicationDetailsCity = {
    id: string;
    name: string;
};

export type StoreApplicationDetails = {
    id: string;
    userId: string;
    cityId: string;
    name: string;
    storeType: string;
    description: string;
    cardImageUrl: string;
    email: string;
    status: StoreApplicationDetailsStatus;
    adminNotes: string | null;
    rejectionReason: string | null;
    reviewedByAdminId: string | null;
    reviewedAt: string | null;
    submittedAt: string | null;
    approvedAt: string | null;
    createdAt: string;
    updatedAt: string;
    user: StoreApplicationDetailsUser;
    city: StoreApplicationDetailsCity;
};