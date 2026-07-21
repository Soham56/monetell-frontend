"use client";

import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface ErrorPageProps {
    code?: string | number;
    title?: string;
    description?: string | React.ReactNode;
    showReset?: boolean;
    onReset?: () => void;
}

export function ErrorPage({
    code = "404",
    title = "Page Not Found",
    description = "The page you're looking for doesn't exist or has been moved.",
    showReset = false,
    onReset,
}: ErrorPageProps) {
    return (
        <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-background">
            {/* Subtle background decoration */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center">
                <div className="absolute h-96 w-96 rounded-full bg-foreground/5 blur-3xl" />
            </div>

            <div className="flex w-full max-w-md flex-col items-center justify-center px-4 text-center">
                {/* Icon */}
                <div className="mb-8 rounded-full bg-foreground/5 p-6">
                    <AlertCircle className="h-12 w-12 rounded-full text-red-500" />
                </div>

                {/* Error code */}
                <div className="mb-4">
                    <p className="text-7xl font-bold tracking-tight text-foreground/90">
                        {code}
                    </p>
                </div>

                {/* Title */}
                <h1 className="mb-3 text-2xl font-semibold text-foreground">
                    {title}
                </h1>

                {/* Description */}
                <p className="mb-8 text-base text-foreground/60 leading-relaxed">
                    {description}
                </p>

                {/* Actions */}
                <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                    <Link to="/app" className="flex-1 sm:flex-none">
                        <Button
                            variant="default"
                            size="lg"
                            className="w-full rounded-lg"
                        >
                            Go Back Home
                        </Button>
                    </Link>

                    {showReset && onReset && (
                        <Button
                            variant="outline"
                            size="lg"
                            onClick={onReset}
                            className="w-full rounded-lg sm:w-auto"
                        >
                            Try Again
                        </Button>
                    )}
                </div>

                {/* Subtle help text */}
                <p className="mt-10 text-sm text-foreground/40">
                    Need help?{" "}
                    <Link
                        to="/support"
                        className="underline hover:text-foreground/60 transition-colors"
                    >
                        Contact support
                    </Link>
                </p>
            </div>
        </main>
    );
}
