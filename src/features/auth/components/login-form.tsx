import { GalleryVerticalEnd } from "lucide-react";
import { useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from "@/components/ui/input-otp";
import { FaGithub } from "react-icons/fa6";
import { supabase } from "@/lib/supabase";
import { useNavigate } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";

export function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const [email, setEmail] = useState("");
    const [showOtpStep, setShowOtpStep] = useState(false);
    const [otp, setOtp] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [githubLoading, setGithubLoading] = useState(false);

    const navigate = useNavigate();

    async function onEmailSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = e.currentTarget;
        const submittedEmail = form.email.value.trim();

        if (!submittedEmail) {
            toast.error("Please enter your email address.");
            return;
        }

        setEmail(submittedEmail);
        setIsSubmitting(true);

        try {
            const result = await supabase.auth.signInWithOtp({
                email: submittedEmail,
                options: {
                    shouldCreateUser: true,
                },
            });

            console.log("Sign-in result:", result);

            if (result.error === null) {
                toast.success("A one-time code has been sent to your email.");
                setShowOtpStep(true);
                return;
            }

            if (result.error) {
                toast.error(result.error.message);
            }
        } catch (error) {
            console.error("Error occurred:", error);
            toast.error("Something went wrong while sending your code.");
        } finally {
            setIsSubmitting(false);
        }
    }

    async function onOtpSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (otp.length !== 8) {
            toast.error("Please enter the 8-digit code.");
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await supabase.auth.verifyOtp({
                email,
                token: otp,
                type: "email",
            });

            console.log("OTP verification result:", result);

            if (result.error) {
                toast.error(result.error.message);
                return;
            }

            toast.success("Login successful.");
            navigate("/mfa");
        } catch (error) {
            console.error("OTP verification error:", error);
            toast.error("Invalid or expired code. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    async function signInWithGoogle() {
        try {
            setGoogleLoading(true);
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw new Error(error.message);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Something went wrong, please try again later!");
            }
        } finally {
            setGoogleLoading(false);
        }
    }

    async function signInWithGithub() {
        try {
            setGithubLoading(true);
            const { error } = await supabase.auth.signInWithOAuth({
                provider: "github",
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            });
            if (error) throw new Error(error.message);
        } catch (error) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Something went wrong, please try again later!");
            }
        } finally {
            setGithubLoading(false);
        }
    }

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            {!showOtpStep ? (
                <form onSubmit={onEmailSubmit}>
                    <FieldGroup>
                        <div className="flex flex-col items-center gap-2 text-center">
                            <a
                                href="#"
                                className="flex flex-col items-center gap-2 font-medium"
                            >
                                <div className="flex size-8 items-center justify-center rounded-md">
                                    <GalleryVerticalEnd className="size-6" />
                                </div>
                                <span className="sr-only">Monetell</span>
                            </a>
                            <h1 className="text-xl font-bold">
                                Welcome to Monetell
                            </h1>
                        </div>
                        <Field>
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                id="email"
                                type="email"
                                placeholder="m@example.com"
                                required
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                value={email}
                            />
                        </Field>
                        <Field>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        <Spinner data-icon="inline-start" />
                                        Sending OTP...
                                    </>
                                ) : (
                                    "Login"
                                )}
                            </Button>
                        </Field>
                        <FieldSeparator>Or</FieldSeparator>
                        <Field className="grid gap-4 sm:grid-cols-2">
                            <Button
                                variant="outline"
                                type="button"
                                onClick={signInWithGithub}
                                disabled={githubLoading}
                            >
                                {githubLoading ? (
                                    <Spinner data-icon="inline-start" />
                                ) : (
                                    <FaGithub className="size-4" />
                                )}
                                Continue with GitHub
                            </Button>
                            <Button
                                variant="outline"
                                type="button"
                                onClick={signInWithGoogle}
                                disabled={googleLoading}
                            >
                                {googleLoading ? (
                                    <Spinner data-icon="inline-start" />
                                ) : (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                                            fill="currentColor"
                                        />
                                    </svg>
                                )}
                                Continue with Google
                            </Button>
                        </Field>
                    </FieldGroup>
                </form>
            ) : (
                <form onSubmit={onOtpSubmit} className="space-y-4">
                    <FieldGroup>
                        <div className="flex flex-col items-center gap-2 text-center">
                            <div className="flex size-8 items-center justify-center rounded-md bg-muted">
                                <GalleryVerticalEnd className="size-5" />
                            </div>
                            <h1 className="text-xl font-bold">
                                Enter your code
                            </h1>
                        </div>

                        <div className="space-y-2 text-center">
                            <p className="text-sm text-muted-foreground">
                                We sent a one-time code to{" "}
                                <strong>{email}</strong>
                            </p>
                            <div className="flex justify-center">
                                <InputOTP
                                    maxLength={8}
                                    value={otp}
                                    onChange={setOtp}
                                    pattern={REGEXP_ONLY_DIGITS}
                                    disabled={isSubmitting}
                                    containerClassName="gap-2"
                                >
                                    <InputOTPGroup className="mt-4">
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                        <InputOTPSlot index={3} />
                                        <InputOTPSlot index={4} />
                                        <InputOTPSlot index={5} />
                                        <InputOTPSlot index={6} />
                                        <InputOTPSlot index={7} />
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1"
                                onClick={() => {
                                    setShowOtpStep(false);
                                    setOtp("");
                                }}
                            >
                                Back
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1"
                                disabled={isSubmitting || otp.length !== 8}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Spinner data-icon="inline-start" />
                                        Verifying...
                                    </>
                                ) : (
                                    "Verify"
                                )}
                            </Button>
                        </div>
                    </FieldGroup>
                </form>
            )}

            {!showOtpStep && (
                <FieldDescription className="px-6 text-center">
                    By clicking continue, you agree to our{" "}
                    <a href="#">Terms of Service</a> and{" "}
                    <a href="#">Privacy Policy</a>.
                </FieldDescription>
            )}
        </div>
    );
}
