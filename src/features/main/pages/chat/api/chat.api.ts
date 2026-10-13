import { supabase } from "@/lib/supabase";

const streamResponse = async (
    messages: Array<{ message: string; role: "user" | "ai" }>,
) => {
    console.log("message", messages);
    const {
        data: { session },
    } = await supabase.auth.getSession();

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/chat` ||
            "http://localhost:3000/api/v1/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session?.access_token}`,
            },
            body: JSON.stringify({
                messages,
            }),
        },
    );

    return response;
};

export { streamResponse };
