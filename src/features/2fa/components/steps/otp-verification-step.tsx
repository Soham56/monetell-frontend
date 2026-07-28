"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { verify2FASetup } from "../../api/auth.api";
import { useTwoFactorContext } from "@/features/2fa/context";
import { useNavigate } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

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
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const firstTimeUser = onBack;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (otp.length !== 6) {
            toast.error("Please enter a valid 6-digit code");
            return;
        }

        setIsLoading(true);
        try {
            const { recoveryCodes } = await verify2FASetup(otp);
            await getToken({ skipCache: true });
            await user?.reload();
            if (!firstTimeUser) {
                navigate("/app");
            }
            setTwoFactor({ backupCodes: recoveryCodes });
            onSubmit();
        } catch (err) {
            console.error("OTP verification failed:", { err });
            toast.error(
                <p className="text-red-600">
                    Failed to verify OTP. Please try again.
                </p>,
            );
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
                        <div className="h-8 w-8 rounded-full bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100 flex items-center justify-center text-sm font-semibold">
                            2
                        </div>
                    )}
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 text-center w-full">
                        Verify with Authenticator
                    </h2>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 ml-10 text-center">
                    Enter the 6-digit code from your authenticator app
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Verification Code
                    </label>
                    <div className="flex justify-center">
                        <InputOTP
                            maxLength={6}
                            value={otp}
                            onChange={(value) => setOtp(value)}
                            disabled={isLoading}
                            className="gap-2"
                            pattern={REGEXP_ONLY_DIGITS}
                        >
                            <InputOTPGroup>
                                <InputOTPSlot
                                    className="bg-background"
                                    index={0}
                                />
                                <InputOTPSlot
                                    className="bg-background"
                                    index={1}
                                />
                                <InputOTPSlot
                                    className="bg-background"
                                    index={2}
                                />
                                <InputOTPSlot
                                    className="bg-background"
                                    index={3}
                                />
                                <InputOTPSlot
                                    className="bg-background"
                                    index={4}
                                />
                                <InputOTPSlot
                                    className="bg-background"
                                    index={5}
                                />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>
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
                            {isLoading ? (
                                <>
                                    <Spinner data-icon="inline-start" />{" "}
                                    Verifying...
                                </>
                            ) : (
                                "Verify"
                            )}
                        </Button>
                    </div>
                ) : (
                    <Button
                        type="submit"
                        disabled={isLoading || otp.length !== 6}
                        className="w-full"
                    >
                        {isLoading ? (
                            <>
                                <Spinner data-icon="inline-start" />{" "}
                                Verifying...
                            </>
                        ) : (
                            "Verify"
                        )}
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
