import type { FilterConfigurations } from "@/types/filter-types";
import React, { createContext, useContext, useState } from "react";

type HomeContextType = {
    configurations: FilterConfigurations;
    setConfigurations: React.Dispatch<
        React.SetStateAction<FilterConfigurations>
    >;
};

const HomeProvider = createContext<HomeContextType>({
    configurations: {},
    setConfigurations: () => {},
});

export function HomeContextProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [configurations, setConfigurations] = useState({});
    return (
        <HomeProvider.Provider
            value={{
                configurations,
                setConfigurations,
            }}
        >
            {children}
        </HomeProvider.Provider>
    );
}

export function useHomeContext() {
    return useContext(HomeProvider);
}
