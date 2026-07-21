import axios from "../../../../../lib/axios";

export const uploadFiles = async (formData: FormData) => {
    try {
        const response = await axios.post("/uploads", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Failed to upload files:", error);
        throw error;
    }
};
