"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { verify2FASetup } from "../../api/auth.api";
import { useTwoFactorContext } from "@/features/2fa/context";
import { useNavigate } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";

interface OTPVerificationStepProps {
    onSubmit: () => void;
    onBack?: () => void;
}

export default function OTPVerificationStep({
    onSubmit,
    onBack,
}: OTPVerificationStepProps) {
    const { setTwoFactor } = useTwoFactorContext();
    const { getToken } = useAuth();
    const { user } = useUser();
    const [otp, setOtp] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const firstTimeUser = onBack;

    const handleOTPChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(/\D/g, "").slice(0, 6);
        setOtp(value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (otp.length !== 6) {
            setError("Please enter a valid 6-digit code");
            return;
        }

        setIsLoading(true);
        try {
            const { recoveryCodes } = await verify2FASetup(otp);
            await getToken({ skipCache: true });
            await user?.reload();
            if (!firstTimeUser) {
                console.log(
                    "on back is not provided, calling onSubmit directly",
                );
                navigate("/app");
            }
            setTwoFactor({ backupCodes: recoveryCodes });
            onSubmit();
        } catch (err) {
            console.error("OTP verification failed:", { err });
            setError("Failed to verify OTP. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full space-y-6 text-center">
            {/* Step Header */}
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    {firstTimeUser && (
                        <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                            2
                        </div>
                    )}
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 text-center w-full">
                        Verify with Authenticator
                    </h2>
                </div>
                <p className="text-sm text-gray-600 ml-10">
                    Enter the 6-digit code from your authenticator app
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label
                        htmlFor="otp"
                        className="block text-sm font-medium text-gray-700"
                    >
                        Verification Code
                    </label>
                    <Input
                        id="otp"
                        type="text"
                        inputMode="numeric"
                        placeholder="000000"
                        value={otp}
                        onChange={handleOTPChange}
                        maxLength={6}
                        className="text-center text-lg tracking-widest font-mono"
                        disabled={isLoading}
                    />
                    {error && <p className="text-sm text-red-600">{error}</p>}
                </div>

                {/* Buttons */}
                {onBack ? (
                    <div className="flex gap-3 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onBack}
                            disabled={isLoading}
                            className="flex-1 bg-transparent"
                        >
                            Back
                        </Button>
                        <Button
                            type="submit"
                            disabled={isLoading || otp.length !== 6}
                            className="flex-1"
                        >
                            {isLoading ? "Verifying..." : "Verify"}
                        </Button>
                    </div>
                ) : (
                    <Button
                        type="submit"
                        disabled={isLoading || otp.length !== 6}
                        className="w-full"
                    >
                        {isLoading ? "Verifying..." : "Verify"}
                    </Button>
                )}
            </form>

            {/* Info */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-700">
                    Make sure your device time is synced correctly for the code
                    to work properly.
                </p>
            </div>
        </div>
    );
}
