import { useEffect, useState } from "react";
import { getDashboardHomeRequest } from "../api/home.api";
import type { DashboardHomeApiResponseData } from "../types/home.api.types";
import { handleBackendError } from "../../../app/utils/handleBackendError";
import { useAppStore } from "../../../app/contexts/app-context/useAppStore";


type UseDashboardHomeReturn = {
    data: DashboardHomeApiResponseData | null;
    mainPageLoading: boolean;
    mainPageError: string | null;
    refetch: () => Promise<void>;
};

export const useDashboardHome = (): UseDashboardHomeReturn => {

    const [data, setData] =
        useState<DashboardHomeApiResponseData | null>(null);

    const {
        mainPageLoading,
        mainPageError,
        setMainPageLoading,
        setMainPageError
    } = useAppStore();

    const fetchDashboardHome = async () => {
        const result = await getDashboardHomeRequest();
        return result;
    };

    useEffect(() => {

        const run = async () => {

            try {

                setMainPageLoading(true);
                setMainPageError(null);

                const result = await fetchDashboardHome();


                setData(result.data);

            } catch (err) {

                const message = handleBackendError(err);
                setMainPageError(message);

            } finally {
                setMainPageLoading(false);
            }
        };

        run();

    }, [setMainPageError, setMainPageLoading]);

    const refetch = async () => {

        try {

            setMainPageLoading(true);
            setMainPageError(null);

            const result = await fetchDashboardHome();

            setData(result.data);

        } catch (err) {

            const message = handleBackendError(err);
            setMainPageError(message);

        } finally {
            setMainPageLoading(false);
        }
    };

    return {
        data,
        mainPageLoading,
        mainPageError,
        refetch,
    };
};