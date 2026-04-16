import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ClerkProvider } from "@clerk/clerk-react";
import { shadcn } from "@clerk/themes";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
    throw new Error("Add your Clerk Publishable Key to the .env file");
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <ClerkProvider
            publishableKey={PUBLISHABLE_KEY}
            appearance={{
                signIn: {
                    theme: shadcn,
                    elements: {
                        rootBox: {
                            width: "100%",
                        },
                        cardBox: {
                            boxShadow: "none",
                            borderRadius: "0",
                            width: "100%",
                        },
                        footer: {
                            display: "none",
                        },
                    },
                },
                signUp: {
                    theme: shadcn,
                    elements: {
                        rootBox: {
                            width: "100%",
                        },
                        cardBox: {
                            boxShadow: "none",
                            borderRadius: "0",
                            width: "100%",
                        },
                        footer: {
                            display: "none",
                        },
                    },
                },
            }}
            afterSignOutUrl="/auth"
        >
            <App />
        </ClerkProvider>
    </StrictMode>,
);
