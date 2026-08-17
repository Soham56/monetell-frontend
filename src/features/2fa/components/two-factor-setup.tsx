"use client";

import { useEffect, useState } from "react";
import QRCodeStep from "./steps/qr-code-step";
import OTPVerificationStep from "./steps/otp-verification-step";
import { toast } from "sonner";
import RippleSpinner from "@/components/shadcn-space/spinner/spinner-09";
import { supabase } from "@/lib/supabase";
import { Shield } from "lucide-react";

type Step = "qr-code" | "otp" | "success";

export default function TwoFactorSetup() {
    const [currentStep, setCurrentStep] = useState<Step>("qr-code");
    const [fade, setFade] = useState(true);
    const [loading, setLoading] = useState(true);
    const [isTwoFaEnabled, setTwoFaEnabled] = useState<boolean | undefined>(
        undefined,
    );

    useEffect(() => {
        async function getFactors() {
            try {
                const { data: factors } = await supabase.auth.mfa.listFactors();
                const isTwoFaEnabled = factors?.totp.some(
                    (factor) => factor.status === "verified",
                );
                setTwoFaEnabled(isTwoFaEnabled);
            } catch (error) {
                if (error instanceof Error) toast.error(error.message);
                else
                    toast.error(
                        "Something went wrong, Please try again later!",
                    );
            } finally {
                setLoading(false);
            }
        }

        getFactors();
    }, []);

    const handleQRCodeSubmit = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentStep("otp");
            setFade(true);
        }, 300);
    };

    const handleBackToQRCode = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentStep("qr-code");
            setFade(true);
        }, 300);
    };

    if (loading) {
        return <RippleSpinner />;
    }

    return (
        <>
            <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold">
                    Two-Factor Authentication
                </h2>
            </div>
            <div className="flex items-center justify-center bg-background">
                <div className="w-full max-w-md">
                    {!isTwoFaEnabled ? (
                        <div
                            className={`transition-all duration-300 ${fade ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                        >
                            {currentStep === "qr-code" && (
                                <QRCodeStep onSubmit={handleQRCodeSubmit} />
                            )}
                            {currentStep === "otp" && (
                                <OTPVerificationStep
                                    onBack={handleBackToQRCode}
                                />
                            )}
                        </div>
                    ) : (
                        <OTPVerificationStep />
                    )}
                </div>
            </div>
        </>
    );
}
