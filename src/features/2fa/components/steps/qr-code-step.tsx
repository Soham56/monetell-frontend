"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useTwoFactorContext } from "@/features/2fa/context/mfa-context";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { supabase } from "@/lib/supabase";

interface QRCodeStepProps {
    onSubmit: () => void;
}

export default function QRCodeStep({ onSubmit }: QRCodeStepProps) {
    const { qrCode, manualKey, setTwoFactor } = useTwoFactorContext();
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerateQR = async () => {
        setIsLoading(true);
        try {
            const { data, error } = await supabase.auth.mfa.enroll({
                factorType: "totp",
                friendlyName: "monetell",
            });
            if (error) throw new Error(error.message);
            console.log(data);
            setTwoFactor({
                manualKey: data.totp.secret,
                qrCode: data.totp.qr_code,
                factorId: data.id,
            });
        } catch (err) {
            console.error("Failed to generate QR code:", err);
            toast.error(
                <p className="text-red-600">
                    Failed to generate QR code. Please try again.
                </p>,
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = () => {
        onSubmit();
    };

    return (
        <div className="w-full space-y-6">
            {/* Step Header */}
            <div className="space-y-2">
                <div className="flex items-center justify-center">
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                        Scan QR Code
                    </h2>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 ml-10 text-center">
                    Scan this QR code with your authenticator app
                </p>
            </div>

            {/* QR Code Display */}
            {qrCode ? (
                <div className="space-y-4">
                    <div className="flex justify-center rounded-xl p-4 bg-slate-50 border-2 border-slate-200 dark:bg-slate-950 dark:border-slate-700 dark:ring-slate-600">
                        <div className="relative h-48 w-48 overflow-hidden rounded-md bg-white">
                            <img
                                src={qrCode || ""}
                                alt="QR Code for 2FA"
                                className="h-full w-full object-contain bg-white"
                            />
                        </div>
                    </div>

                    {/* Manual Entry Option */}
                    <div className="space-y-2">
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                            Can't scan? Enter this code manually:
                        </p>
                        <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded font-mono text-sm text-slate-900 dark:text-slate-100 break-all text-center border border-slate-200 dark:border-slate-700">
                            {manualKey}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            Enter this key in your authenticator app (Google
                            Authenticator, Authy, Microsoft Authenticator, etc.)
                        </p>
                    </div>

                    {/* Proceed Button */}
                    <Button onClick={handleSubmit} className="w-full">
                        Next Step
                    </Button>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="p-8 text-center bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
                        <p className="text-sm text-gray-600 mb-4">
                            Ready to set up two-factor authentication?
                        </p>
                        <Button
                            onClick={handleGenerateQR}
                            disabled={isLoading}
                            className="w-full"
                        >
                            {isLoading ? (
                                <>
                                    <Spinner /> Generating...
                                </>
                            ) : (
                                "Generate QR Code"
                            )}
                        </Button>
                    </div>
                </div>
            )}

            {/* Info Banner */}
            <div className="p-3 bg-slate-50 border border-slate-200 dark:bg-slate-950 dark:border-slate-700 rounded-lg">
                <p className="text-xs text-slate-700 dark:text-slate-300">
                    You'll need an authenticator app installed on your phone.
                    Download one if you don't have it.
                </p>
            </div>
        </div>
    );
}
