import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import type { FilterConfigurations } from "@/types/filter-types";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type HomeContextType = {
    configurations: FilterConfigurations;
    setConfigurations: React.Dispatch<
        React.SetStateAction<FilterConfigurations>
    >;
    user: User;
    signOut: () => Promise<void>;
    signingOut: boolean;
};

type User = Partial<{
    userId: string;
    userFullName: string;
    userEmail: string;
    userProfilePicture: string;
}>;

const HomeProvider = createContext<HomeContextType>({
    configurations: {},
    setConfigurations: () => {},
    user: {},
    async signOut() {},
    signingOut: false,
});

export function HomeContextProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [configurations, setConfigurations] = useState({});
    const [user, setUser] = useState<User>({});
    const [loading, setLoading] = useState(true);
    const [signingOut, setSigningOut] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const {
                    data: { user },
                    error,
                } = await supabase.auth.getUser();

                if (error) {
                    toast.error(error.message);
                    navigate("/auth");
                    return;
                }

                setUser({
                    userId: user?.id,
                    userFullName: user?.user_metadata.full_name || "User",
                    userEmail: user?.email,
                    userProfilePicture: user?.user_metadata.avatar_url,
                });
            } catch (error) {
                console.error("Error inside home context provider", error);
                if (error instanceof Error) toast.error(error.message);
                else
                    toast.error("Something went wrong, please try again later");
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const signOut = async () => {
        try {
            setSigningOut(true);
            const { error } = await supabase.auth.signOut();
            navigate("/auth");
            if (error) throw new Error(error.message);
        } catch (error) {
            if (error instanceof Error) toast.error(error.message);
            else toast.error("Something went wrong, please try again later !");
        } finally {
            setSigningOut(false);
        }
    };

    if (loading) return <RippleSpinner />;

    return (
        <HomeProvider.Provider
            value={{
                configurations,
                setConfigurations,
                user,
                signOut,
                signingOut,
            }}
        >
            {children}
        </HomeProvider.Provider>
    );
}

export function useHomeContext() {
    return useContext(HomeProvider);
}
