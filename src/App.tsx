import { Protect } from "@clerk/clerk-react";
import { HomePage, Layout } from "./app/home";
import LandingPage from "./app/landing/page";
import SignInPage from "./app/auth/page";
import TwoFactorAuthenticationPage from "./app/2fa/page";
import {
    createBrowserRouter,
    Navigate,
    RouterProvider,
} from "react-router-dom";
import { fetchTableData } from "./app/home/page";
import TwoFaProtected from "./context/twoFaVerified";
import { ThemeProvider } from "./components/theme-provider";
import { DocumentsPage } from "./app/files/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "charts",
                element: <div> Charts Page</div>,
            },
            {
                path: "ai-analysis",
                element: <div> AI Analysis Page</div>,
            },
            {
                path: "documents",
                element: <DocumentsPage />,
            },
        ],
    },
]);

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <RouterProvider router={router} />
        </ThemeProvider>
    );
}

export default App;
