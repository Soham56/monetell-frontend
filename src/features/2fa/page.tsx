"use client";
import TwoFactorSetup from "@/features/2fa/components/two-factor-setup";

export default function TwoFactorSetupPage() {
    return (
        <main className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10 space-y-10">
            <TwoFactorSetup />
        </main>
    );
}
