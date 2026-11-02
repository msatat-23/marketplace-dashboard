import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";


export type AppContextValues = {
    openSideBar: boolean;
    setOpenSideBar: Dispatch<SetStateAction<boolean>>;
    mainPageLoading: boolean;
    setMainPageLoading: Dispatch<SetStateAction<boolean>>;
    mainPageError: string | null;
    setMainPageError: Dispatch<SetStateAction<string | null>>;
}

export const AppContext =
    createContext<AppContextValues | undefined>(undefined);