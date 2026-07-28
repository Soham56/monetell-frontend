"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { generate2FASetup } from "../../api/auth.api";
import { useTwoFactorContext } from "@/features/2fa/context";
import { toast } from "sonner";

interface QRCodeStepProps {
    onSubmit: () => void;
}

export default function QRCodeStep({ onSubmit }: QRCodeStepProps) {
    const { qrCode, manualKey, setTwoFactor } = useTwoFactorContext();
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerateQR = async () => {
        setIsLoading(true);
        try {
            const { manualKey, qrCode } = await generate2FASetup();
            setTwoFactor({ manualKey, qrCode });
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <div className="w-full space-y-6">
            {/* Step Header */}
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        1
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900">
                        Scan QR Code
                    </h2>
                </div>
                <p className="text-sm text-gray-600 ml-10">
                    Scan this QR code with your authenticator app
                </p>
            </div>

            {/* QR Code Display */}
            {qrCode ? (
                <div className="space-y-4">
                    <div className="flex justify-center p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                        <div className="relative h-48 w-48">
                            <img
                                src={qrCode || "/vite.svg"}
                                alt="QR Code for 2FA"
                                className="w-full h-full object-contain rounded-md"
                            />
                        </div>
                    </div>

                    {/* Manual Entry Option */}
                    <div className="space-y-2">
                        <p className="text-xs text-gray-600">
                            Can't scan? Enter this code manually:
                        </p>
                        <div className="p-3 bg-gray-100 rounded font-mono text-sm text-gray-900 break-all text-center">
                            {manualKey}
                        </div>
                        <p className="text-xs text-gray-500">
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
                            {isLoading ? "Generating..." : "Generate QR Code"}
                        </Button>
                    </div>
                </div>
            )}

            {/* Info Banner */}
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-700">
                    You'll need an authenticator app installed on your phone.
                    Download one if you don't have it.
                </p>
            </div>
        </div>
    );
}
