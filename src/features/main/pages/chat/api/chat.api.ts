import { supabase } from "@/lib/supabase";

type ChatRequest =
    | {
          messages: Array<{ message: string; role: "user" | "ai" }>;
      }
    | {
          threadId: string;
          merchantMasterId: string;
      };

const streamResponse = async (request: ChatRequest) => {
    const {
        data: { session },
    } = await supabase.auth.getSession();

    const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api/v1"}/chat`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session?.access_token}`,
            },
            body: JSON.stringify(request),
        },
    );

    return response;
};

export { streamResponse };
