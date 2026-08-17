import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Callback() {
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (!session) {
                toast.error("Verification unsuccessfull, Please login again!");
                navigate("/login");
                return;
            }

            toast.success("You are successfully verified!");
            navigate("/mfa");
        };

        checkSession();
    }, [navigate]);

    return <RippleSpinner />;
}
