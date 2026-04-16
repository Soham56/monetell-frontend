import axios from "./axios";

export const getFiles = async (
    pageNo: number = 0,
    pageSize: number = 10,
    filters?: Record<string, any>,
) => {
    try {
        const response = await axios.get(`/files`, {
            params: { pageNo, pageSize, ...filters },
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
