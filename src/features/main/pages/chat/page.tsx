"use client";

import {
    ArrowUpIcon,
    GlobeIcon,
    ImageIcon,
    MicIcon,
    PaperclipIcon,
    PlusIcon,
    RefreshCcwIcon,
    TelescopeIcon,
    UserIcon,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import {
    MessageScroller,
    MessageScrollerButton,
    MessageScrollerContent,
    MessageScrollerProvider,
    MessageScrollerViewport,
    MessageScrollerItem,
} from "@/components/ui/message-scroller";
import {
    Message,
    MessageContent,
    MessageFooter,
} from "@/components/ui/message";

import { useState } from "react";
import { streamResponse } from "./api/chat.api";
import ReactMarkdown from "react-markdown";
import { RiGeminiFill } from "react-icons/ri";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageAvatar } from "@/components/ui/message";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";

type ChatObject = {
    role: "user" | "ai";
    id: string;
    parts: Array<string>;
    error?: string;
};

function transformMessages(messages: Array<ChatObject>) {
    return messages.map((message) => {
        return {
            role: message.role,
            message: message.parts.reduce((acc, part) => acc + part, ""),
        };
    });
}

export default function MessageScrollerDemo() {
    const [userInput, setUserInput] = useState<string>("");
    const [statusMessage, setStatusMessage] = useState<string>("");
    const [messages, setMessages] = useState<Array<ChatObject>>([]);
    const [isBusy, setIsBusy] = useState(false);

    async function sendMessage(userQuery: string, messages: Array<ChatObject>) {
        try {
            setIsBusy(true);
            setUserInput("");
            setStatusMessage("Thinking...");
            setMessages([
                ...messages,
                {
                    role: "user",
                    id: String(Math.random() * 100),
                    parts: [userQuery],
                },
                {
                    role: "ai",
                    id: String(Math.random() * 100),
                    parts: [],
                },
            ]);
            const response = await streamResponse(
                transformMessages([
                    ...messages,
                    {
                        role: "user",
                        id: String(Math.random() * 100),
                        parts: [userQuery],
                    },
                ]),
            );

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);

                const errorMessage =
                    errorData?.message ||
                    `Error ${response.status}: ${response.statusText}`;

                throw new Error(errorMessage);
            }

            if (!response.body) {
                throw new Error("Response body is not readable");
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = "";
            let aiMessages: Array<string> = [];

            while (true) {
                const { value, done } = await reader.read();

                if (done) {
                    break;
                }

                buffer += decoder.decode(value, {
                    stream: true,
                });

                const events = buffer.split("\n\n");

                buffer = events.pop() ?? "";

                for (const event of events) {
                    const jsonEvent = JSON.parse(event);
                    console.log(jsonEvent);
                    if (jsonEvent?.event === "messages") {
                        aiMessages = [...aiMessages, jsonEvent?.data?.message];
                        setMessages([
                            ...messages,
                            {
                                role: "user",
                                id: String(Math.random() * 100),
                                parts: [userQuery],
                            },
                            {
                                role: "ai",
                                id: jsonEvent?.data?.id,

                                parts: aiMessages,
                            },
                        ]);
                    }
                    if (jsonEvent?.event === "tools") {
                        console.log("Hi I am in tool call", jsonEvent);
                        if (jsonEvent?.data?.phase === "tool-finished")
                            setStatusMessage("");
                        else setStatusMessage(jsonEvent?.data?.name);
                    }
                    if (jsonEvent?.event === "error") {
                        setMessages([
                            ...messages,
                            {
                                role: "user",
                                id: String(Math.random() * 100),
                                parts: [userQuery],
                            },
                            {
                                role: "ai",
                                id:
                                    jsonEvent?.data?.id ||
                                    String(Math.random() * 100),
                                parts: aiMessages,
                                error: jsonEvent?.data?.message,
                            },
                        ]);
                    }
                }
                console.log(aiMessages);
            }
        } catch (error) {
            console.error(error);
            console.error((error as Error).message);
            setMessages([
                ...messages,
                {
                    role: "user",
                    id: String(Math.random() * 100),
                    parts: [userQuery],
                },
                {
                    role: "ai",
                    id: String(Math.random() * 100),
                    parts: [],
                    error: (error as Error)?.message,
                },
            ]);
        } finally {
            setIsBusy(false);
            setStatusMessage("");
        }
    }

    async function retryMessage() {
        const failedMessage = messages[messages.length - 1];
        const userMessage = messages[messages.length - 2];

        if (!failedMessage?.error || userMessage?.role !== "user") return;

        const previousMessages = messages.slice(0, -2);
        setMessages(() => previousMessages);
        await sendMessage(userMessage.parts[0], previousMessages);
    }

    return (
        <Card className="mx-auto h-[calc(100svh-var(--header-height)-1rem)] w-[90vw] gap-0 border-0 bg-transparent py-0 shadow-none lg:w-[80vw]">
            <CardHeader className="mx-auto w-full max-w-5xl shrink-0 bg-transparent px-0 py-4">
                <CardTitle className="flex items-center justify-center gap-2 text-center">
                    <RiGeminiFill />
                    Monetell Ai
                </CardTitle>
                <CardDescription className="text-center">
                    Powered by gemini
                </CardDescription>
            </CardHeader>
            <CardContent className="flex min-h-0 flex-1 flex-col px-0">
                <MessageScrollerProvider>
                    <div className="relative flex min-h-0 flex-1 w-full flex-col overflow-hidden bg-background">
                        <div className="flex min-h-0 flex-1 overflow-hidden px-2 sm:px-4 md:px-6">
                            {messages.length === 0 ? (
                                <Empty className="h-full w-full px-6 pb-32 pt-24 md:pb-40">
                                    <EmptyHeader>
                                        <EmptyTitle className="text-2xl font-normal tracking-tight md:text-3xl">
                                            What&apos;s on the agenda today?
                                        </EmptyTitle>
                                    </EmptyHeader>
                                </Empty>
                            ) : (
                                <MessageScroller className="mx-auto w-full max-w-3xl">
                                    <MessageScrollerViewport>
                                        <MessageScrollerContent
                                            aria-busy={isBusy}
                                            className="py-4"
                                        >
                                            {messages.map((message, index) => (
                                                <MessageScrollerItem
                                                    key={message.id}
                                                    messageId={message.id}
                                                    scrollAnchor={
                                                        message.role === "user"
                                                    }
                                                >
                                                    <Message
                                                        align={
                                                            message.role ===
                                                            "user"
                                                                ? "end"
                                                                : "start"
                                                        }
                                                        className="w-full"
                                                    >
                                                        <MessageAvatar className="mt-1 size-8 bg-muted">
                                                            {message.role ===
                                                            "ai" ? (
                                                                <RiGeminiFill className="size-5 text-blue-500" />
                                                            ) : (
                                                                <Avatar className="size-8">
                                                                    <AvatarFallback>
                                                                        <UserIcon className="size-4" />
                                                                    </AvatarFallback>
                                                                </Avatar>
                                                            )}
                                                        </MessageAvatar>
                                                        <MessageContent>
                                                            {message.role ===
                                                                "ai" &&
                                                                index ===
                                                                    messages.length -
                                                                        1 &&
                                                                statusMessage && (
                                                                    <Message>
                                                                        <MessageAvatar />
                                                                        <Marker role="status">
                                                                            <MarkerIcon>
                                                                                <Spinner />
                                                                            </MarkerIcon>
                                                                            <MarkerContent className="shimmer">
                                                                                {
                                                                                    statusMessage
                                                                                }
                                                                            </MarkerContent>
                                                                        </Marker>
                                                                    </Message>
                                                                )}
                                                            <Bubble
                                                                variant={
                                                                    message.role ===
                                                                    "ai"
                                                                        ? "muted"
                                                                        : "default"
                                                                }
                                                            >
                                                                <BubbleContent>
                                                                    <ReactMarkdown>
                                                                        {message.parts.reduce(
                                                                            (
                                                                                completeMessage: string,
                                                                                message,
                                                                            ) => {
                                                                                return (
                                                                                    completeMessage +
                                                                                    message
                                                                                );
                                                                            },
                                                                            "",
                                                                        )}
                                                                    </ReactMarkdown>
                                                                </BubbleContent>
                                                            </Bubble>
                                                            {message.error && (
                                                                <MessageFooter className="gap-2">
                                                                    <span className="font-normal text-destructive">
                                                                        {
                                                                            message.error
                                                                        }
                                                                    </span>
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon-sm"
                                                                        title="Retry"
                                                                        aria-label="Retry"
                                                                        onClick={
                                                                            retryMessage
                                                                        }
                                                                    >
                                                                        <RefreshCcwIcon />
                                                                    </Button>
                                                                </MessageFooter>
                                                            )}
                                                        </MessageContent>
                                                    </Message>
                                                </MessageScrollerItem>
                                            ))}
                                        </MessageScrollerContent>
                                    </MessageScrollerViewport>
                                    <MessageScrollerButton />
                                </MessageScroller>
                            )}
                        </div>
                    </div>
                </MessageScrollerProvider>
            </CardContent>
            <CardFooter className="mx-auto w-full max-w-3xl shrink-0 bg-transparent px-0 pb-4 pt-3 sm:pb-6">
                <div className="w-full">
                    <div className="mx-auto w-full max-w-3xl">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (isBusy || !userInput) {
                                    return;
                                }
                                console.log(userInput);
                                sendMessage(userInput, messages);
                            }}
                            className="w-full"
                        >
                            <InputGroup className="rounded-4xl border-0 bg-muted/70 px-1 shadow-none transition-colors focus-within:bg-muted md:rounded-3xl">
                                <InputGroupInput
                                    value={userInput}
                                    placeholder="Ask anything"
                                    className="h-12 px-4 text-base md:h-14 md:px-5"
                                    onChange={(e) =>
                                        setUserInput(e.target.value)
                                    }
                                />
                                <InputGroupAddon
                                    align="block-end"
                                    className="px-3 pb-3 pt-0 md:px-4 md:pb-3"
                                >
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <InputGroupButton
                                                aria-label="Add files"
                                                type="button"
                                                size="icon-sm"
                                                variant="ghost"
                                                className="rounded-full"
                                            >
                                                <PlusIcon />
                                            </InputGroupButton>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            align="start"
                                            side="top"
                                            className="w-44"
                                        >
                                            <DropdownMenuItem>
                                                <PaperclipIcon />
                                                Add Photos & Files
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem>
                                                <ImageIcon />
                                                Create Image
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <TelescopeIcon />
                                                Deep Research
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <GlobeIcon />
                                                Web Search
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                    <div className="ml-auto flex items-center gap-1">
                                        <InputGroupButton
                                            type="button"
                                            variant="ghost"
                                            size="icon-sm"
                                            aria-label="Use microphone"
                                            className="rounded-full"
                                        >
                                            <MicIcon />
                                        </InputGroupButton>
                                        <InputGroupButton
                                            type="submit"
                                            variant="default"
                                            size="icon-sm"
                                            disabled={
                                                isBusy || !userInput.trim()
                                            }
                                            className="rounded-full bg-blue-600 text-white hover:bg-blue-500 disabled:bg-blue-600/40"
                                        >
                                            <ArrowUpIcon />
                                            <span className="sr-only">
                                                Send
                                            </span>
                                        </InputGroupButton>
                                    </div>
                                </InputGroupAddon>
                            </InputGroup>
                        </form>
                        <p className="mt-2 text-center text-[11px] text-muted-foreground">
                            Monetell can make mistakes. Check important info.
                        </p>
                    </div>
                </div>
            </CardFooter>
        </Card>
    );
}
