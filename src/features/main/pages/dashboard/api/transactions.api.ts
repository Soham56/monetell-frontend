import type { FilterConfigurations } from "@/types/filter-types";
import axios from "../../../../../lib/axios";
export async function fetchTransactions(params: FilterConfigurations) {
    try {
        const response = await axios.get("/transactions", { params });
        return response.data;
    } catch (error) {
        console.error("Error fetching transactions:", error);
    }
}

export async function fetchCardDetails(span: string) {
    try {
        const response = await axios.get(`/transactions/card`, {
            params: { span },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching card details:", error);
    }
}

export async function fetchChartDetails(fromDate: Date, toDate: Date) {
    try {
        const response = await axios.get(`/transactions/chart`, {
            params: { fromDate, toDate },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching chart details:", error);
    }
}
