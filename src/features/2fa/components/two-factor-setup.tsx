"use client";

import { useState } from "react";
import QRCodeStep from "./steps/qr-code-step";
import OTPVerificationStep from "./steps/otp-verification-step";
import SuccessStep from "./steps/success-step";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

type Step = "qr-code" | "otp" | "success";

export default function TwoFactorSetup() {
    const { user } = useUser();
    const isTwoFaVerified = user?.publicMetadata?.two_factor_enabled;
    const navigate = useNavigate();

    const [currentStep, setCurrentStep] = useState<Step>("qr-code");
    const [fade, setFade] = useState(true);

    const handleQRCodeSubmit = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentStep("otp");
            setFade(true);
        }, 300);
    };

    const handleOTPSubmit = () => {
        setFade(false);
        setTimeout(() => {
            setCurrentStep("success");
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

    return (
        <div className="w-full max-w-md">
            {!isTwoFaVerified ? (
                <div
                    className={`transition-all duration-300 ${fade ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
                >
                    {currentStep === "qr-code" && (
                        <QRCodeStep onSubmit={handleQRCodeSubmit} />
                    )}
                    {currentStep === "otp" && (
                        <OTPVerificationStep
                            onSubmit={handleOTPSubmit}
                            onBack={handleBackToQRCode}
                        />
                    )}
                    {currentStep === "success" && <SuccessStep />}
                </div>
            ) : (
                <OTPVerificationStep onSubmit={() => navigate("/app")} />
            )}
        </div>
    );
}
