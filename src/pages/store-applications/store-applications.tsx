import { useState } from "react";
import StoreApplicationsPageView from "../../features/store-applications/components/store-applications-page-view";
import type {
    StoreApplicationsFilters,
    StoreApplicationsPageData,
} from "../../features/store-applications/types/store-applications.types";

const mockData: StoreApplicationsPageData = {
    summary: {
        totalApplications: 86,
        pendingApplications: 17,
        approvedApplications: 41,
        needsChangesApplications: 12,
        rejectedApplications: 16,
    },
    applications: [
        {
            id: "app12345678",
            name: "متجر التقنية الحديثة",
            storeType: "إلكترونيات",
            email: "store@example.com",
            status: "PENDING",
            createdAt: new Date().toISOString(),
            submittedAt: new Date().toISOString(),
            reviewedAt: null,
            cityName: "دمشق",
            applicant: {
                id: "user123",
                fullName: "أحمد محمد",
                phone: "0999999999",
                email: "ahmad@example.com",
            },
        },
        {
            id: "app87654321",
            name: "متجر الأناقة",
            storeType: "ألبسة",
            email: "fashion@example.com",
            status: "APPROVED",
            createdAt: new Date().toISOString(),
            submittedAt: new Date().toISOString(),
            reviewedAt: new Date().toISOString(),
            cityName: "حلب",
            applicant: {
                id: "user999",
                fullName: "سارة علي",
                phone: "0988888888",
                email: "sara@example.com",
            },
        },
    ],
    pagination: {
        page: 1,
        limit: 10,
        total: 86,
        totalPages: 9,
    },
};

const initialFilters: StoreApplicationsFilters = {
    search: "",
    status: "ALL",
    cityId: "",
    sortBy: "createdAt",
    sortOrder: "desc",
};

export default function StoreApplicationsPage() {
    const [filters, setFilters] =
        useState<StoreApplicationsFilters>(initialFilters);

    return (
        <StoreApplicationsPageView
            data={mockData}
            filters={filters}
            onSearchChange={(value) =>
                setFilters((prev) => ({ ...prev, search: value }))
            }
            onStatusChange={(value) =>
                setFilters((prev) => ({ ...prev, status: value }))
            }
            onCityChange={(value) =>
                setFilters((prev) => ({ ...prev, cityId: value }))
            }
            onSortByChange={(value) =>
                setFilters((prev) => ({ ...prev, sortBy: value }))
            }
            onSortOrderChange={(value) =>
                setFilters((prev) => ({ ...prev, sortOrder: value }))
            }
            onClearFilters={() => setFilters(initialFilters)}
            onRefresh={() => console.log("refresh store applications")}
            onPageChange={(page) => console.log("go to page", page)}
        />
    );
}