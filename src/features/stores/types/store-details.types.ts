import type { StoreStatus } from "./stores.types";

export type StoreDetailsOwner = {
    id: string;
    fullName: string;
    phone: string;
    email: string | null;
};

export type StoreDetailsCity = {
    id: string;
    name: string;
};

export type StoreDetailsCounts = {
    listings: number;
    follows: number;
    storeCategories: number;
};

export type StoreDetails = {
    id: string;
    userId: string;
    cityId: string;
    name: string;
    storeType: string;
    description: string;
    cardImageUrl: string;
    logoUrl: string | null;
    coverUrl: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    status: StoreStatus;
    isVerified: boolean;
    createdAt: string;
    updatedAt: string;
    city: StoreDetailsCity;
    user: StoreDetailsOwner;
    _count: StoreDetailsCounts;
};