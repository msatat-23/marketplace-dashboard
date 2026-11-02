//#########################RESPONSE#########################//


export type DashboardStatsResponse = {
    totalUsers: number;
    totalStores: number;
    totalListings: number;
    totalCategories: number;
    pendingStoreApplications: number;
    publishedListings: number;
};

export type DashboardAttentionResponse = {
    pendingStoreApplications: number;
    pendingListings: number;
    pendingUsers: number;
    unreadNotifications: number;
};

export type DashboardMonthlyPerformanceResponse = {
    name: string;
    users: number;
    listings: number;
};

export type DashboardListingsStatusResponse = {
    name: string;
    value: number;
};

export type DashboardWeeklyStoreApplicationsResponse = {
    name: string;
    value: number;
};

export type DashboardRecentActivityResponse = {
    title: string;
    description: string;
    time: string;
    type: "warning" | "info" | "danger" | "success";
};

export type DashboardHomeApiResponseData = {
    stats: DashboardStatsResponse;
    attention: DashboardAttentionResponse;
    monthlyPerformance: DashboardMonthlyPerformanceResponse[];
    listingsStatus: DashboardListingsStatusResponse[];
    weeklyStoreApplications: DashboardWeeklyStoreApplicationsResponse[];
    recentActivity: DashboardRecentActivityResponse[];
};

export type DashboardHomeApiResponse = {
    success: boolean;
    data: DashboardHomeApiResponseData;
};