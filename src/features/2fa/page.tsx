"use client";
import TwoFactorSetup from "@/features/2fa/components/two-factor-setup";
import { Shield } from "lucide-react";
import { TwoFactorProvider } from "./context";

export default function TwoFactorSetupPage() {
    return (
        <TwoFactorProvider>
            <main className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10 space-y-10">
                <div className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold">
                        Two-Factor Authentication
                    </h2>
                </div>
                <div className="flex items-center justify-center bg-background">
                    <TwoFactorSetup />
                </div>
            </main>
        </TwoFactorProvider>
    );
}
