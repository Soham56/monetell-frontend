import { Protect } from "@clerk/clerk-react";
import { HomePage } from "./features/main";
import Layout from "@/layouts/main";
import LandingPage from "./features/landing/page";
import SignInPage from "./features/auth/page";
import TwoFactorAuthenticationPage from "./features/2fa/page";
import ComingSoonPage from "@/components/coming-soon";

import {
    createBrowserRouter,
    Navigate,
    RouterProvider,
} from "react-router-dom";
import TwoFaProtected from "./context/twoFaVerified";
import { ThemeProvider } from "./context/theme-provider";
import { DocumentsPage } from "./features/main/pages/files/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorPage } from "./components/error-page";
import ErrorHandler from "./features/main/error";
import { Toaster } from "./components/ui/sonner";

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
                element: <SignInPage />,
            },
        ],
    },
    {
        path: "/2fa-setup",
        element: (
            <Protect fallback={<Navigate to="/auth" />}>
                <TwoFactorAuthenticationPage />
            </Protect>
        ),
    },
    {
        path: "/app",
        element: (
            <Protect fallback={<Navigate to="/auth" />}>
                <TwoFaProtected>
                    <QueryClientProvider client={queryClient}>
                        <Layout />
                    </QueryClientProvider>
                </TwoFaProtected>
            </Protect>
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
                path: "ai-analysis",
                element: <ComingSoonPage />,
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
