export type StatItem = {
    title: string;
    value: string;
    change: string;
    positive: boolean;
};

export type MonthlyPerformanceItem = {
    name: string;
    users: number;
    listings: number;
};

export type ListingsStatusItem = {
    name: string;
    value: number;
    color: string;
};

export type ApplicationsItem = {
    name: string;
    value: number;
};

export type ActivityType = "warning" | "info" | "danger" | "success";

export type RecentActivityItem = {
    title: string;
    description: string;
    time: string;
    type: ActivityType;
};

export type PendingItem = {
    label: string;
    value: number;
};



