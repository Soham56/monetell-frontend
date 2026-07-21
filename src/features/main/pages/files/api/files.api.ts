import axios from "@/lib/axios";
import type { FileFilters } from "../types/files";

export const getFiles = async (
    pageNo: number = 0,
    pageSize: number = 10,
    filters?: FileFilters,
) => {
    try {
        const fileFilters = {
            fileName: filters?.search,
            bankAccountIds: filters?.accounts.map(
                (account) => account.accountId,
            ),
            status: filters?.status,
        };
        const response = await axios.get(`/files`, {
            params: { pageNo, pageSize, ...fileFilters },
        });
        return response.data;
    } catch (error) {
        console.error("Failed to fetch files:", error);
    }
};

export const getFileSummary = async () => {
    try {
        const response = await axios.get(`/files/summary`);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch file summary:", error);
    }
};

export const getDistinctAccounts = async () => {
    try {
        const response = await axios.get("/files/accounts");
        return response.data;
    } catch (error) {
        console.error("Failed to fetch distinct accounts: ", error);
    }
};

export const getDistinctStatus = async () => {
    try {
        const response = await axios.get("/files/statuses");
        return response.data;
    } catch (error) {
        console.error("Failed to fetch distinct status: ", error);
    }
};
