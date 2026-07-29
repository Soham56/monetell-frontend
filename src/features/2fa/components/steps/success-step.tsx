"use client";

import { useTwoFactorContext } from "@/features/2fa/context";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function SuccessStep() {
    const { backupCodes } = useTwoFactorContext();
    const [copied, setCopied] = useState(false);

    const handleCopyBackupCodes = async () => {
        const codesText = backupCodes.join("\n");
        try {
            await navigator.clipboard.writeText(codesText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy backup codes:", err);
            toast.error(
                <p className="text-red-600">
                    Failed to copy backup codes. Please try again.
                </p>,
            );
        }
    };

    const handleDownloadBackupCodes = () => {
        const codesText = backupCodes.join("\n");
        const element = document.createElement("a");
        element.setAttribute(
            "href",
            "data:text/plain;charset=utf-8," + encodeURIComponent(codesText),
        );
        element.setAttribute("download", "backup-codes.txt");
        element.style.display = "none";
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="w-full space-y-6">
            {/* Success Icon */}
            <div className="flex justify-center">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                    <svg
                        className="h-8 w-8 text-green-600"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
            </div>

            {/* Success Message */}
            <div className="space-y-2 text-center">
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-slate-100">
                    Two-Factor Authentication Enabled!
                </h2>
                <p className="text-sm text-gray-600 dark:text-slate-400">
                    Your account is now protected with two-factor authentication
                </p>
            </div>

            {/* Backup Codes Section */}
            <div className="space-y-3">
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-slate-100">
                        Backup Codes
                    </label>
                    <p className="text-xs text-gray-600 dark:text-slate-400">
                        Save these codes in a safe place. You can use them to
                        access your account if you lose access to your
                        authenticator app.
                    </p>
                </div>

                {/* Backup Codes Display */}
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2 font-mono text-sm text-gray-900 dark:bg-slate-950 dark:border-slate-700 dark:text-slate-100">
                    {backupCodes.map((code, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <span className="text-gray-400 dark:text-slate-500 w-4">
                                {index + 1}.
                            </span>
                            <span className="tracking-wide">{code}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2">
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleCopyBackupCodes}
                    className="w-full bg-transparent"
                >
                    {copied ? "Copied!" : "Copy Codes"}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleDownloadBackupCodes}
                    className="w-full bg-transparent"
                >
                    Download Codes
                </Button>
            </div>

            {/* Important Notice */}
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg space-y-2 dark:bg-yellow-950 dark:border-yellow-700">
                <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-200">
                    Important
                </p>
                <p className="text-xs text-yellow-800 dark:text-yellow-100">
                    Once you leave this page, you won't be able to see these
                    backup codes again. Make sure to save them before
                    proceeding.
                </p>
            </div>

            {/* Home Button */}
            <Button className="w-full">
                <Link to="/app" className="w-full">
                    Go to Home
                </Link>
            </Button>
        </div>
    );
}
