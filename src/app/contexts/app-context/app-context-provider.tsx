import { useState, type ReactNode } from "react";
import { AppContext } from "./app-context";




interface AppContextProviderProps {
    children: ReactNode;
};


export default function AppContextProvider({ children }: AppContextProviderProps) {

    const [openSideBar, setOpenSideBar] = useState<boolean>(false);

    return <AppContext.Provider value={{ openSideBar, setOpenSideBar }}>
        {children}
    </AppContext.Provider>

};