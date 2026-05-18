import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { queryClient } from "../lib/query-client";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";



type QueryClientProviderProps = {
    children: ReactNode;
};

export default function QueryClientProviderWrapper({
    children
}: QueryClientProviderProps) {


    return <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>;

};