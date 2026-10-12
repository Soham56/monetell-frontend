import { HomePage } from "./features/main";
import Layout from "@/layouts/main";
import LandingPage from "./features/landing/page";
import AuthPage from "./features/auth/page";
import TwoFactorAuthenticationPage from "./features/2fa/page";
import ComingSoonPage from "@/components/coming-soon";
import ChatPage from "./features/main/pages/chat/page";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import TwoFaProtected from "./context/twoFaVerified";
import { ThemeProvider } from "./context/theme-provider";
import { DocumentsPage } from "./features/main/pages/files/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorPage } from "./components/error-page";
import ErrorHandler from "./features/main/error";
import { Toaster } from "./components/ui/sonner";
import { TwoFactorProvider } from "./features/2fa/context/mfa-context";
import AuthGuard from "./features/2fa/auth-guard";
import { IsMfaVerified } from "./features/2fa/mfa-verified";
import Callback from "./features/auth/callback-page";

const queryClient = new QueryClient();

const router = createBrowserRouter([
    {
        path: "/",
        children: [
            {
                index: true,
                element: <LandingPage />,
            },
            {
                path: "auth",
                element: <AuthPage />,
            },
            {
                path: "auth/callback",
                element: <Callback />,
            },
        ],
    },
    {
        path: "/mfa",
        element: (
            <>
                <AuthGuard>
                    <IsMfaVerified>
                        <TwoFactorProvider>
                            <TwoFactorAuthenticationPage />
                        </TwoFactorProvider>
                    </IsMfaVerified>
                </AuthGuard>
            </>
        ),
    },
    {
        path: "/app",
        element: (
            <AuthGuard>
                <TwoFaProtected>
                    <QueryClientProvider client={queryClient}>
                        <Layout />
                    </QueryClientProvider>
                </TwoFaProtected>
            </AuthGuard>
        ),
        errorElement: <ErrorHandler />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "charts",
                element: <ComingSoonPage />,
            },
            {
                path: "chat",
                element: <ChatPage />,
            },
            {
                path: "documents",
                element: <DocumentsPage />,
            },
            {
                path: "*",
                element: <ErrorPage />,
            },
        ],
    },
    {
        path: "*",
        element: <ErrorPage />,
    },
]);

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <RouterProvider router={router} />
            <Toaster />
        </ThemeProvider>
    );
}

export default App;
