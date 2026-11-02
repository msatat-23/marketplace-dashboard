import { useState, type ReactNode } from "react";
import { AppContext } from "./app-context";




interface AppContextProviderProps {
    children: ReactNode;
};


export default function AppContextProvider({ children }: AppContextProviderProps) {

    const [openSideBar, setOpenSideBar] = useState<boolean>(false);
    const [mainPageLoading, setMainPageLoading] = useState<boolean>(false);
    const [mainPageError, setMainPageError] = useState<string | null>(null);

    return <AppContext.Provider value={{
        openSideBar,
        setOpenSideBar,
        mainPageLoading,
        setMainPageLoading,
        mainPageError,
        setMainPageError
    }}>
        {children}
    </AppContext.Provider>

};