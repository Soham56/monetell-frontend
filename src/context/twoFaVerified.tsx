import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";

export default function TwoFaProtected({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);
    const [isTwoFaVerified, setIsTwoFaVerified] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const { data: assuranceLevel, error } =
                    await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

                if (error) throw new Error(error.message);

                const twoFaVerified =
                    assuranceLevel?.nextLevel === "aal2" &&
                    assuranceLevel.currentLevel === assuranceLevel.nextLevel;

                setIsTwoFaVerified(twoFaVerified);
            } catch (error) {
                if (error instanceof Error) toast.error(error.message);
                else
                    toast.error(
                        "Something went wrong, please try again later !",
                    );
            } finally {
                setLoading(false);
            }
        })();
    });

    if (loading) return <RippleSpinner />;

    return (
        <>
            {isTwoFaVerified ? <>{children}</> : <Navigate to="/mfa" replace />}
        </>
    );
}
