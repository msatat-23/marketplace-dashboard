import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";


export type AppContextValues = {
    openSideBar: boolean;
    setOpenSideBar: Dispatch<SetStateAction<boolean>>
}

export const AppContext =
    createContext<AppContextValues | undefined>(undefined);