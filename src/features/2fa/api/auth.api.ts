import axios from "@/lib/axios";

export const generate2FASetup = async () => {
    try {
        const response = await axios.get("/2fa/setup");
        return response.data;
    } catch (error) {
        console.error("Failed to generate 2FA setup:", error);
    }
};

export const verify2FASetup = async (token: string) => {
    try {
        const response = await axios.post("/2fa/verify", { token });
        return response.data;
    } catch (error) {
        console.error("Failed to verify 2FA setup:", error);
        throw error;
    }
};
