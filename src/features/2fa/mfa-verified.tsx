import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function IsMfaVerified({ children }: { children: ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [mfaVerified, setMfaVerified] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkMfaVerification = async function () {
            try {
                const { data: assuranceLevel, error } =
                    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

                const isMfaVerified =
                    assuranceLevel?.nextLevel === "aal2" &&
                    assuranceLevel.currentLevel === assuranceLevel.nextLevel;

                if (error) throw new Error(error.message);

                setMfaVerified(isMfaVerified);
            } catch (error) {
                console.error("Error inside mfa", error);
                if (error instanceof Error) {
                    navigate("/auth");
                    toast.error(error.message);
                } else
                    toast.error(
                        "Something went wrong, please try again later!",
                    );
            } finally {
                setLoading(false);
            }
        };
        checkMfaVerification();
    }, []);

    if (loading) {
        return <RippleSpinner />;
    }

    if (mfaVerified) {
        return <Navigate to={"/app"} replace></Navigate>;
    }

    return <>{children}</>;
}
