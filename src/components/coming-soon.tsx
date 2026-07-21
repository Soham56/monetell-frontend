"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Page() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        setSubmitted(true);
        setEmail("");
        setLoading(false);

        // Reset after 3 seconds
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-xl">
                {/* Logo/Wordmark area */}
                <div className="mb-6">
                    <div className="text-xs font-light tracking-widest text-muted-foreground uppercase">
                        introducing
                    </div>
                </div>

                {/* Main content */}
                <div className="space-y-6">
                    {/* Headline - Large and bold */}
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight text-foreground">
                        Something beautiful is coming.
                    </h1>

                    {/* Subheading */}
                    <p className="text-base md:text-lg font-light text-muted-foreground max-w-lg leading-relaxed">
                        We&apos;re working on something special. Be the first to
                        know when we launch.
                    </p>

                    {/* Email signup form */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col sm:flex-row gap-2 pt-4"
                    >
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            className="flex-1 h-11 px-4 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent transition-all"
                            required
                        />
                        <Button
                            type="submit"
                            disabled={loading || !email}
                            className="h-11 px-8 whitespace-nowrap"
                            variant="default"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span
                                        className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"
                                        aria-hidden="true"
                                    />
                                    Joining...
                                </span>
                            ) : submitted ? (
                                "Thank you!"
                            ) : (
                                "Join waitlist"
                            )}
                        </Button>
                    </form>

                    {/* Success message */}
                    {submitted && (
                        <p className="mt-3 text-sm text-muted-foreground animate-in fade-in-50 duration-300">
                            Check your email to confirm your spot.
                        </p>
                    )}
                </div>

                {/* Decorative elements */}
                <div className="mt-12 space-y-4">
                    {/* Divider */}
                    <div className="h-px bg-border" />

                    {/* Footer text */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-xs text-muted-foreground">
                        <p>Stay tuned for updates</p>
                        <div className="flex gap-6 text-xs text-muted-foreground">
                            <a
                                href="#"
                                className="hover:text-foreground transition-colors"
                            >
                                Twitter
                            </a>
                            <a
                                href="#"
                                className="hover:text-foreground transition-colors"
                            >
                                Instagram
                            </a>
                            <a
                                href="#"
                                className="hover:text-foreground transition-colors"
                            >
                                Email
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
