import { checkTwoFaVerified } from "@/utils/utils";
import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

export default function TwoFaProtected({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useUser();
    const userLastTimeSignedIn = user?.lastSignInAt as Date,
        userLastTwoFaVerified = user?.publicMetadata
            ?.last_twofa_verified_at as string;

    if (!userLastTimeSignedIn || !userLastTwoFaVerified) {
        return <Navigate to="/2fa-setup" replace />;
    }
    const isTwoFaEnabled = (
        user?.publicMetadata as { two_factor_enabled?: boolean }
    )?.two_factor_enabled;

    const isTwoFaVerified = checkTwoFaVerified(
        userLastTimeSignedIn,
        userLastTwoFaVerified,
        isTwoFaEnabled || false,
    );

    return (
        <>
            {isTwoFaVerified ? (
                <>{children}</>
            ) : (
                <Navigate to="/2fa-setup" replace />
            )}
        </>
    );
}
