import { supabase } from "@/lib/supabase";
import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { Navigate } from "react-router-dom";

export default function AuthGuard({ children }: { children: ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const {
                    data: { session },
                    error,
                } = await supabase.auth.getSession();

                if (error) throw new Error(error.message);
                setIsAuthenticated(!!session);
            } catch (error) {
                if (error instanceof Error) {
                    toast.error(error.message);
                    setIsAuthenticated(false);
                } else
                    toast.error(
                        "Something went wrong, please try again later !",
                    );
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) {
        return <RippleSpinner />;
    }

    if (!isAuthenticated) {
        return <Navigate to={"/auth"} replace />;
    }

    return <>{children}</>;
}
