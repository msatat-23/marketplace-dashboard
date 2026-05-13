import UsersPageView from "../../features/users/components/users-page-view";
import type { UsersFilters, UsersPageData } from "../../features/users/types/users.types";
import { useState } from "react";

const mockData: UsersPageData = {
    summary: {
        totalUsers: 120,
        activeUsers: 85,
        pendingUsers: 20,
        suspendedUsers: 15,
    },
    users: [
        {
            id: "1a2b3c4d5e",
            fullName: "أحمد محمد",
            phone: "0999999999",
            email: "ahmad@example.com",
            avatarUrl: null,
            cityName: "دمشق",
            status: "ACTIVE",
            role: "USER",
            phoneVerified: true,
            emailVerified: false,
            createdAt: new Date().toISOString(),
            lastLoginAt: new Date().toISOString(),
        },
        {
            id: "2b3c4d5e6f",
            fullName: "سارة علي",
            phone: "0988888888",
            email: "sara@example.com",
            avatarUrl: null,
            cityName: "حلب",
            status: "PENDING",
            role: "ADMIN",
            phoneVerified: true,
            emailVerified: true,
            createdAt: new Date().toISOString(),
            lastLoginAt: null,
        },
    ],
    pagination: {
        page: 1,
        limit: 10,
        total: 120,
        totalPages: 12,
    },
};

const initialFilters: UsersFilters = {
    search: "",
    status: "ALL",
    role: "ALL",
    cityId: "",
    sortBy: "createdAt",
    sortOrder: "desc",
};

export default function Users() {
    const [filters, setFilters] = useState<UsersFilters>(initialFilters);

    return (
        <UsersPageView
            data={mockData}
            filters={filters}
            onSearchChange={(value) =>
                setFilters((prev) => ({ ...prev, search: value }))
            }
            onStatusChange={(value) =>
                setFilters((prev) => ({ ...prev, status: value }))
            }
            onRoleChange={(value) =>
                setFilters((prev) => ({ ...prev, role: value }))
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
            onRefresh={() => console.log("refresh")}
            onPageChange={(page) => console.log("go to page", page)}
        />
    );
}