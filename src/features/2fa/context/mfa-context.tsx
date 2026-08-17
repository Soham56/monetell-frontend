import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type TwoFactorState = {
    qrCode: string | null;
    manualKey: string | null;
    factorId: string;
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
        factorId: "",
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        (async () => {
            try {
                const { data, error } = await supabase.auth.mfa.listFactors();

                if (error) throw new Error(error.message);

                const factor = data.totp.find(
                    (factor) => factor.status === "verified",
                );

                setState({ ...state, factorId: factor?.id || "" });
            } catch (error) {
                if (error instanceof Error) {
                    toast.error(error.message);
                    navigate("/auth");
                } else
                    toast.error(
                        "Something went wrong, please try again later !",
                    );
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const setTwoFactor: TwoFactorUpdate = (patch) => {
        setState((s) => ({ ...s, ...patch }));
    };

    if (loading) return <RippleSpinner />;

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
