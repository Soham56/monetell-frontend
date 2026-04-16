import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import CardSection from "./card-section";
import {
    fetchCardDetails,
    fetchChartDetails,
    fetchTransactions,
} from "@/api/transactions.api";
import { ChartBarMultiple } from "@/components/bar-chart";
import { subDays } from "date-fns";

export async function fetchTableData() {
    try {
        const [transactions, cardDetails, chartDetails] = await Promise.all([
            fetchTransactions({ pageNo: 0, pageSize: 10 }),
            fetchCardDetails("month"),
            fetchChartDetails(subDays(new Date(), 7), new Date()),
        ]);
        return { transactions, cardDetails, chartDetails };
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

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
