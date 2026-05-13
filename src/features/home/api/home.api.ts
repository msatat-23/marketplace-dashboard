import type { DashboardHomeApiResponse } from "../types/home.api.types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getDashboardHomeRequest = async (
    token: string
): Promise<DashboardHomeApiResponse["data"]> => {
    const response = await fetch(`${API_BASE_URL}/dashboard-home`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    const result: DashboardHomeApiResponse = await response.json();

    if (!response.ok || !result.success) {
        throw new Error("Failed to fetch dashboard home data");
    }

    return result.data;
};