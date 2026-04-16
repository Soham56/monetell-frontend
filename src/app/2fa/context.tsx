import { checkTwoFaVerified } from "@/utils";
import { useUser } from "@clerk/clerk-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Navigate, useNavigate } from "react-router-dom";

type TwoFactorState = {
    qrCode: string | null;
    manualKey: string | null;
    backupCodes: string[];
};

type TwoFactorUpdate = (patch: Partial<TwoFactorState>) => void;

type TwoFactorContextType = TwoFactorState & {
    setTwoFactor: TwoFactorUpdate;
};

const TwoFactorContext = createContext<TwoFactorContextType | undefined>(
    undefined,
);

export function TwoFactorProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<TwoFactorState>({
        qrCode: null,
        manualKey: null,
        backupCodes: [],
    });
    const navigate = useNavigate();
    const { user } = useUser();

    const setTwoFactor: TwoFactorUpdate = (patch) => {
        setState((s) => ({ ...s, ...patch }));
    };

    const userLastTimeSignedIn = user?.lastSignInAt as Date,
        userLastTwoFaVerified = user?.publicMetadata
            ?.last_twofa_verified_at as string;

    const isTwoFaEnabled = (
        user?.publicMetadata as { two_factor_enabled?: boolean }
    )?.two_factor_enabled;

    const isTwoFaVerified = checkTwoFaVerified(
        userLastTimeSignedIn,
        userLastTwoFaVerified,
        isTwoFaEnabled || false,
    );

    console.log("TwoFaVerified in context:", isTwoFaVerified);

    if (isTwoFaVerified) {
        return <Navigate to="/app" replace />;
    }

    return (
        <TwoFactorContext.Provider value={{ ...state, setTwoFactor }}>
            {children}
        </TwoFactorContext.Provider>
    );
}

export function useTwoFactorContext() {
    const ctx = useContext(TwoFactorContext);
    if (!ctx)
        throw new Error(
            "useTwoFactorContext must be used within TwoFactorProvider",
        );
    return ctx;
}
