import type {
    ApplicationsItem,
    ListingsStatusItem,
    MonthlyPerformanceItem,
    PendingItem,
    RecentActivityItem,
    StatItem,
} from "../types/home.types";

import { ROUTES } from "../../../app/constants/routesPaths";

export const stats: StatItem[] = [
    {
        title: "إجمالي المستخدمين",
        value: "12,480",
        change: "+12.4%",
        positive: true,
    },
    {
        title: "إجمالي المتاجر",
        value: "1,245",
        change: "+8.1%",
        positive: true,
    },
    {
        title: "الإعلانات المنشورة",
        value: "8,932",
        change: "+15.2%",
        positive: true,
    },
    {
        title: "طلبات المتاجر المعلقة",
        value: "48",
        change: "-3.8%",
        positive: false,
    },
];

export const monthlyPerformance: MonthlyPerformanceItem[] = [
    { name: "يناير", users: 400, listings: 240 },
    { name: "فبراير", users: 520, listings: 310 },
    { name: "مارس", users: 610, listings: 390 },
    { name: "أبريل", users: 730, listings: 470 },
    { name: "مايو", users: 860, listings: 540 },
    { name: "يونيو", users: 940, listings: 610 },
    { name: "يوليو", users: 1020, listings: 680 },
];

export const listingsStatusData: ListingsStatusItem[] = [
    { name: "منشورة", value: 62, color: "#38bdf8" },
    { name: "معلقة", value: 18, color: "#f59e0b" },
    { name: "مرفوضة", value: 12, color: "#dc2626" },
    { name: "مباعة", value: 8, color: "#16a34a" },
];

export const applicationsData: ApplicationsItem[] = [
    { name: "السبت", value: 12 },
    { name: "الأحد", value: 18 },
    { name: "الاثنين", value: 9 },
    { name: "الثلاثاء", value: 15 },
    { name: "الأربعاء", value: 21 },
    { name: "الخميس", value: 17 },
    { name: "الجمعة", value: 11 },
];

export type quickActionType = {
    title: string;
    link: string;
};

export const quickActions: quickActionType[] = [
    { title: "مراجعة طلبات المتاجر", link: ROUTES.STOREAPPLICATIONS },
    { title: "إدارة المستخدمين", link: ROUTES.USERS },
    { title: "عرض الإعلانات", link: ROUTES.LISTINGS },
    { title: "إضافة تصنيف", link: ROUTES.CATEGORIES },
];

export const recentActivities: RecentActivityItem[] = [
    {
        title: "تم إرسال طلب متجر جديد",
        description: "متجر التقنية الحديثة بانتظار المراجعة",
        time: "منذ 12 دقيقة",
        type: "warning",
    },
    {
        title: "تم نشر إعلان جديد",
        description: "إعلان جديد ضمن تصنيف الإلكترونيات",
        time: "منذ 25 دقيقة",
        type: "info",
    },
    {
        title: "تم تعليق مستخدم",
        description: "تم تغيير حالة أحد المستخدمين إلى suspended",
        time: "منذ ساعة",
        type: "danger",
    },
    {
        title: "تم قبول طلب متجر",
        description: "تمت الموافقة على متجر جديد في دمشق",
        time: "منذ ساعتين",
        type: "success",
    },
];

export const pendingItems: PendingItem[] = [
    { label: "طلبات متاجر بانتظار المراجعة", value: 18 },
    { label: "إعلانات بانتظار النشر", value: 34 },
    { label: "مستخدمون بحاجة مراجعة", value: 7 },
    { label: "إشعارات غير مقروءة", value: 23 },
];