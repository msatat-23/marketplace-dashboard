import { useEffect, useState } from "react";
import { getDashboardHomeRequest } from "../api/home.api";
import type { DashboardHomeApiResponseData } from "../types/home.api.types";
import { useAuthStore } from "../../../app/contexts/auth-context/useAuthStore";

type UseDashboardHomeReturn = {
    data: DashboardHomeApiResponseData | null;
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
};

export const useDashboardHome = (): UseDashboardHomeReturn => {
    const { token } = useAuthStore();

    const [data, setData] =
        useState<DashboardHomeApiResponseData | null>(null);

    const [loading, setLoading] =
        useState<boolean>(true);

    const [error, setError] =
        useState<string | null>(null);

    const fetchDashboardHome = async (currentToken: string) => {
        const result = await getDashboardHomeRequest(currentToken);
        return result;
    };

    useEffect(() => {
        let isMounted = true;

        const run = async () => {
            if (!token) {
                if (isMounted) {
                    setError("Unauthorized");
                    setLoading(false);
                }
                return;
            }

            try {
                if (isMounted) {
                    setLoading(true);
                    setError(null);
                }

                const result = await fetchDashboardHome(token);

                if (isMounted) {
                    setData(result);
                }
            } catch (err) {
                console.error(err);

                if (isMounted) {
                    setError("حدث خطأ أثناء تحميل بيانات الصفحة الرئيسية");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        run();

        return () => {
            isMounted = false;
        };
    }, [token]);

    const refetch = async () => {
        if (!token) {
            setError("Unauthorized");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const result = await fetchDashboardHome(token);
            setData(result);
        } catch (err) {
            console.error(err);
            setError("حدث خطأ أثناء تحميل بيانات الصفحة الرئيسية");
        } finally {
            setLoading(false);
        }
    };

    return {
        data,
        loading,
        error,
        refetch,
    };
};