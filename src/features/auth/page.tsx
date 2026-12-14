import { LoginForm } from "@/features/auth/components/login-form";
import { ModeToggle } from "@/components/mode-toggle";

export default function AuthPage() {
    return (
        <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
            <div className="absolute right-6 top-6 z-10">
                <ModeToggle />
            </div>
            <div className="w-full max-w-sm">
                <LoginForm />
            </div>
        </div>
    );
}
