import type { LoggedUser } from "@/types";
import { createContext, useState, type PropsWithChildren } from "react";

type AppContextType = {
    loggedUser: LoggedUser | null;
    setLoggedUser: (user: LoggedUser | null) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
};



export const AppContext = createContext<AppContextType | undefined>(undefined);

export default function AppContextProvider({ children }: PropsWithChildren) {
    const [loggedUser, setLoggedUser] = useState<LoggedUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <AppContext.Provider value={{ loggedUser, setLoggedUser, isLoading, setIsLoading }}>
            {children}
        </AppContext.Provider>
    );
}