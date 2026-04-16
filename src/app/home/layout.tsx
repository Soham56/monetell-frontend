import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { Outlet, useNavigation } from "react-router-dom";
import { HomeContextProvider } from "./context";
import LoadingPage from "./loading";

export default function Layout() {
    const navigation = useNavigation();
    const isLoading = navigation.state === "loading";
    console.log(navigation);
    return (
        <HomeContextProvider>
            <SidebarProvider
                style={
                    {
                        "--sidebar-width": "calc(var(--spacing) * 72)",
                        "--header-height": "calc(var(--spacing) * 12)",
                    } as React.CSSProperties
                }
            >
                <AppSidebar variant="inset" collapsible="icon" />
                <SidebarInset>
                    <SiteHeader />
                    <div className="flex flex-1 flex-col">
                        <div className="@container/main flex flex-1 flex-col gap-2">
                            {isLoading ? <LoadingPage /> : <Outlet />}
                        </div>
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </HomeContextProvider>
    );
}
