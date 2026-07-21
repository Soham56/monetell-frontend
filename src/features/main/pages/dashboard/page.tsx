import { ChartAreaInteractive } from "@/features/main/pages/dashboard/components/chart-area-interactive";
import { DataTable } from "@/features/main/pages/dashboard/components/data-table";
import CardSection from "./components/card-section";

export default function Page() {
    return (
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <CardSection />
            <div className="px-4 lg:px-6">
                <ChartAreaInteractive />
            </div>
            <DataTable />
        </div>
    );
}
