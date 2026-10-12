const streamResponse = async (
    messages: Array<{ message: string; role: "user" | "ai" }>,
) => {
    console.log("message", messages);
    const response = await fetch("http://localhost:3000/api/v1/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            messages,
        }),
    });

    return response;
};

export { streamResponse };
