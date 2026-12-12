"use client";

import {
    ArrowUpIcon,
    Brain,
    CircleCheck,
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
    MessageHeader,
} from "@/components/ui/message";

import { useRef, useState } from "react";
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
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
    Trace,
    TraceCollapsible,
    TraceCollapsibleContent,
    TraceCollapsibleTrigger,
    TraceIcon,
    TraceLine,
    TraceTitle,
} from "@/components/ui/trace";
import {
    SpendingAnalyticsCard,
} from "./components/spending-analytics-card";
import {
    isSpendingAnalyticsResponse,
    type SpendingAnalyticsToolData,
} from "./components/spending-analytics";

type ChatObject = {
    role: "user" | "ai";
    id: string;
    parts: Array<string>;
    error?: string;
    selectedMerchantId?: string;
    merchantSelection?: {
        threadId?: string;
        merchantQuery: string;
        options: Array<{ id: string; name: string }>;
    };
    toolData?: Array<SpendingAnalyticsToolData>;
};

type ChatStreamEvent = {
    event: string;
    data?: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isChatStreamEvent(value: unknown): value is ChatStreamEvent {
    return (
        isRecord(value) &&
        typeof value.event === "string" &&
        (!("data" in value) ||
            isRecord(value.data))
    );
}

function isMerchantOption(
    value: unknown,
): value is { id: string; name: string } {
    return (
        typeof value === "object" &&
        value !== null &&
        "id" in value &&
        typeof value.id === "string" &&
        "name" in value &&
        typeof value.name === "string"
    );
}

function transformMessages(messages: Array<ChatObject>) {
    return messages.map((message) => {
        return {
            role: message.role,
            message: message.parts.reduce((acc, part) => acc + part, ""),
        };
    });
}

function parseEventFrame(frame: string): ChatStreamEvent | null {
    const trimmedFrame = frame.trim();
    if (!trimmedFrame) return null;

    if (trimmedFrame.startsWith("{")) {
        const event: unknown = JSON.parse(trimmedFrame);
        return isChatStreamEvent(event) ? event : null;
    }

    const lines = trimmedFrame.split(/\r?\n/);
    const event = lines
        .find((line) => line.startsWith("event:"))
        ?.slice("event:".length)
        .trim();
    const data = lines
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice("data:".length).trim())
        .join("\n");

    if (!data) return null;
    const parsedData: unknown = JSON.parse(data);
    if (!isRecord(parsedData)) return null;
    const eventData =
        "data" in parsedData && isRecord(parsedData.data)
            ? parsedData.data
            : parsedData;
    const eventName =
        event || ("event" in parsedData && typeof parsedData.event === "string"
            ? parsedData.event
            : undefined);
    if (!eventName) return null;
    return {
        event: eventName,
        data: eventData,
    };
}

async function readChatStream(
    response: Response,
    onEvent: (event: ChatStreamEvent) => void,
) {
    if (!response.body) {
        throw new Error("Response body is not readable");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    const processFrames = (final = false) => {
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = final ? "" : (frames.pop() ?? "");
        for (const frame of final ? frames.concat(buffer) : frames) {
            const event = parseEventFrame(frame);
            if (event) onEvent(event);
        }
    };

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        processFrames();
    }

    buffer += decoder.decode();
    processFrames(true);
}

export default function MessageScrollerDemo() {
    const [userInput, setUserInput] = useState<string>("");
    const [statusMessage, setStatusMessage] = useState<string>("Thinking...");
    const [thoughts, setThoughts] = useState<Array<string>>([]);
    const [messages, setMessages] = useState<Array<ChatObject>>([]);
    const [isBusy, setIsBusy] = useState(false);
    const threadIdRef = useRef<string | undefined>(undefined);
    const awaitingMerchantSelection =
        messages[messages.length - 1]?.merchantSelection !== undefined;

    function updateStatus(event: ChatStreamEvent) {
        if (event.event === "tools") {
            const phase = event.data?.phase;
            const name = event.data?.name;
            const toolName = typeof name === "string" ? name : "tool";

            if (phase === "on_tool_start" || phase === "tool-started") {
                const thought = `Running ${toolName}...`;
                setStatusMessage(thought);
                setThoughts((currentThoughts) => [...currentThoughts, thought]);
            } else if (
                phase === "on_tool_end" ||
                phase === "tool-finished"
            ) {
                setThoughts((currentThoughts) => [
                    ...currentThoughts,
                    `Finished ${toolName}.`,
                ]);
                setStatusMessage("Analyzing results...");
            }
        }

        if (event.event === "messages") {
            setStatusMessage("Generating response...");
        }
    }

    function updateAssistantMessage(
        assistantId: string,
        update: (message: ChatObject) => ChatObject,
    ) {
        setMessages((currentMessages) =>
            currentMessages.map((message) =>
                message.id === assistantId ? update(message) : message,
            ),
        );
    }

    async function runRequest(
        request:
            | {
                  messages: Array<{ message: string; role: "user" | "ai" }>;
              }
            | { threadId: string; merchantMasterId: string },
        assistantId: string,
    ) {
        let requestFailed = false;
        let receivedMerchantSelection = false;
        try {
            setIsBusy(true);
            setStatusMessage("Thinking...");
            updateAssistantMessage(assistantId, (message) => ({
                ...message,
                error: undefined,
            }));
            const response = await streamResponse(request);

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);

                const errorMessage =
                    errorData?.message ||
                    `Error ${response.status}: ${response.statusText}`;

                throw new Error(errorMessage);
            }

            await readChatStream(response, (event) => {
                console.debug("[chat] stream event received", event.event);
                updateStatus(event);
                if (event.event === "conversation") {
                    if (typeof event.data?.threadId === "string") {
                        threadIdRef.current = event.data.threadId;
                    }
                }
                if (
                    event.event === "messages" &&
                    typeof event.data?.message === "string"
                ) {
                    const content = event.data.message;
                    updateAssistantMessage(assistantId, (message) => ({
                        ...message,
                        parts: [...message.parts, content],
                    }));
                }
                if (
                    event.event === "merchant_selection" &&
                    typeof event.data?.merchantQuery === "string" &&
                    Array.isArray(event.data.options)
                ) {
                    const merchantQuery = event.data.merchantQuery;
                    const options = event.data.options.filter(isMerchantOption);
                    if (options.length) {
                        receivedMerchantSelection = true;
                        updateAssistantMessage(assistantId, (message) => ({
                            ...message,
                            merchantSelection: {
                                threadId:
                                    typeof event.data?.threadId === "string"
                                        ? event.data.threadId
                                        : threadIdRef.current,
                                merchantQuery,
                                options,
                            },
                            selectedMerchantId: undefined,
                        }));
                    }
                }
                if (event.event === "tool_data") {
                    const toolName = event.data?.name;
                    const payload = event.data?.data;
                    const validPayload =
                        isSpendingAnalyticsResponse(payload);
                    const payloadRecord = isRecord(payload) ? payload : null;
                    const bucketCount =
                        payloadRecord &&
                        Array.isArray(payloadRecord.timeBuckets)
                            ? payloadRecord.timeBuckets.length
                            : undefined;
                    const diagnostic = {
                        toolName:
                            typeof toolName === "string" ? toolName : undefined,
                        payloadType: typeof payload,
                        payloadKeys: payloadRecord
                            ? Object.keys(payloadRecord)
                            : undefined,
                        responseType: payloadRecord?.type,
                        chartType: payloadRecord?.chartType,
                        groupingInterval: payloadRecord?.groupingInterval,
                        bucketCount,
                        validSpendingAnalyticsResponse: validPayload,
                    };

                    console.info(
                        "[chat] tool_data received",
                        diagnostic,
                    );

                    if (
                        typeof toolName === "string" &&
                        validPayload
                    ) {
                        const toolData: SpendingAnalyticsToolData = {
                            name: toolName,
                            data: payload,
                        };
                        updateAssistantMessage(assistantId, (message) => ({
                            ...message,
                            toolData: [...(message.toolData ?? []), toolData],
                        }));
                    } else {
                        console.warn(
                            "[chat] tool_data was not rendered; unexpected tool name or response shape",
                            diagnostic,
                        );
                    }
                }
                if (event.event === "error") {
                    requestFailed = true;
                    updateAssistantMessage(assistantId, (message) => ({
                        ...message,
                        error:
                            typeof event.data?.message === "string"
                                ? event.data.message
                                : "Something went wrong. Please try again.",
                    }));
                }
                if (
                    event.event === "done" &&
                    !requestFailed &&
                    !receivedMerchantSelection
                ) {
                    updateAssistantMessage(assistantId, (message) => ({
                        ...message,
                        merchantSelection: undefined,
                    }));
                }
            });
        } catch (error) {
            requestFailed = true;
            console.error(error);
            updateAssistantMessage(assistantId, (message) => ({
                ...message,
                error: (error as Error)?.message,
            }));
        } finally {
            setIsBusy(false);
            setStatusMessage("Thoughts");
        }
    }

    async function sendMessage(
        userQuery: string,
        previousMessages: Array<ChatObject>,
    ) {
        setUserInput("");
        setThoughts([]);
        const userMessage: ChatObject = {
            role: "user",
            id: crypto.randomUUID(),
            parts: [userQuery],
        };
        const assistantMessage: ChatObject = {
            role: "ai",
            id: crypto.randomUUID(),
            parts: [],
        };
        setMessages([...previousMessages, userMessage, assistantMessage]);

        await runRequest(
            {
                messages: transformMessages([...previousMessages, userMessage]),
            },
            assistantMessage.id,
        );
    }

    async function selectMerchant(
        assistantMessage: ChatObject,
        merchantMasterId: string,
    ) {
        const selection = assistantMessage.merchantSelection;
        const threadId = selection?.threadId || threadIdRef.current;
        if (!selection || !threadId || isBusy) return;

        setThoughts([]);
        await runRequest(
            {
                threadId,
                merchantMasterId,
            },
            assistantMessage.id,
        );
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
                                                                (!message.merchantSelection ||
                                                                    (isBusy &&
                                                                        Boolean(
                                                                            message.selectedMerchantId,
                                                                        ))) && (
                                                                    <MessageHeader>
                                                                        <Trace>
                                                                            <TraceCollapsible>
                                                                                <TraceCollapsibleTrigger>
                                                                                    <TraceLine
                                                                                        status={
                                                                                            isBusy
                                                                                                ? "running"
                                                                                                : undefined
                                                                                        }
                                                                                    >
                                                                                        <TraceIcon>
                                                                                            {isBusy ? (
                                                                                                <Spinner />
                                                                                            ) : (
                                                                                                <Brain />
                                                                                            )}
                                                                                        </TraceIcon>
                                                                                        <TraceTitle>
                                                                                            {
                                                                                                statusMessage
                                                                                            }
                                                                                        </TraceTitle>
                                                                                    </TraceLine>
                                                                                </TraceCollapsibleTrigger>
                                                                                <TraceCollapsibleContent>
                                                                                    {thoughts.map(
                                                                                        (
                                                                                            thought: string,
                                                                                        index: number,
                                                                                        ) => (
                                                                                            <TraceLine key={`${thought}-${index}`}>
                                                                                                <TraceIcon>
                                                                                                    <CircleCheck />
                                                                                                </TraceIcon>
                                                                                                <TraceTitle>
                                                                                                    {thought}
                                                                                                </TraceTitle>
                                                                                            </TraceLine>
                                                                                        ),
                                                                                    )}
                                                                                </TraceCollapsibleContent>
                                                                            </TraceCollapsible>
                                                                        </Trace>
                                                                    </MessageHeader>
                                                                )}
                                                            {message.parts.some(
                                                                (part) =>
                                                                    part.trim(),
                                                            ) && (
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
                                                                                    part,
                                                                                ) =>
                                                                                    completeMessage +
                                                                                    part,
                                                                                "",
                                                                            )}
                                                                        </ReactMarkdown>
                                                                    </BubbleContent>
                                                                </Bubble>
                                                            )}
                                                            {message.toolData?.map(
                                                                (
                                                                    toolData,
                                                                    toolDataIndex,
                                                                ) => (
                                                                    <SpendingAnalyticsCard
                                                                        key={`${toolData.name}-${toolDataIndex}`}
                                                                        response={
                                                                            toolData.data
                                                                        }
                                                                    />
                                                                ),
                                                            )}
                                                            {message.merchantSelection &&
                                                                !(
                                                                    isBusy &&
                                                                    message.selectedMerchantId
                                                                ) && (
                                                                <Card className="w-full max-w-md gap-0 overflow-hidden py-0">
                                                                    <CardHeader className="px-4 pt-4 pb-0">
                                                                        <CardTitle className="text-sm">
                                                                            Confirm
                                                                            the
                                                                            merchant
                                                                        </CardTitle>
                                                                        <CardDescription>
                                                                            Choose
                                                                            the
                                                                            best
                                                                            match
                                                                            for
                                                                            &quot;
                                                                            {
                                                                                message
                                                                                    .merchantSelection
                                                                                    .merchantQuery
                                                                            }
                                                                            &quot;.
                                                                        </CardDescription>
                                                                    </CardHeader>
                                                                    <CardContent className="px-4 pt-4">
                                                                        <RadioGroup
                                                                            aria-label="Choose a merchant"
                                                                            value={
                                                                                message.selectedMerchantId ??
                                                                                ""
                                                                            }
                                                                            onValueChange={(
                                                                                selectedMerchantId,
                                                                            ) =>
                                                                                updateAssistantMessage(
                                                                                    message.id,
                                                                                    (
                                                                                        currentMessage,
                                                                                    ) => ({
                                                                                        ...currentMessage,
                                                                                        selectedMerchantId,
                                                                                    }),
                                                                                )
                                                                            }
                                                                            disabled={
                                                                                isBusy
                                                                            }
                                                                            className="gap-2"
                                                                        >
                                                                            {message.merchantSelection.options.map(
                                                                                (
                                                                                    option,
                                                                                    optionIndex,
                                                                                ) => {
                                                                                    const optionId = `merchant-${message.id}-${optionIndex}`;
                                                                                    const isSelected =
                                                                                        message.selectedMerchantId ===
                                                                                        option.id;

                                                                                    return (
                                                                                        <Label
                                                                                            key={
                                                                                                option.id
                                                                                            }
                                                                                            htmlFor={
                                                                                                optionId
                                                                                            }
                                                                                            className={`flex cursor-pointer items-center gap-3 rounded-md border p-3 transition-colors hover:bg-accent ${
                                                                                                isSelected
                                                                                                    ? "border-primary bg-accent/50"
                                                                                                    : "border-border"
                                                                                            }`}
                                                                                        >
                                                                                            <RadioGroupItem
                                                                                                id={
                                                                                                    optionId
                                                                                                }
                                                                                                value={
                                                                                                    option.id
                                                                                                }
                                                                                            />
                                                                                            <span className="text-sm font-medium">
                                                                                                {
                                                                                                    option.name
                                                                                                }
                                                                                            </span>
                                                                                        </Label>
                                                                                    );
                                                                                },
                                                                            )}
                                                                        </RadioGroup>
                                                                    </CardContent>
                                                                    <CardFooter className="justify-end px-4 pt-4 pb-4">
                                                                        <Button
                                                                            type="button"
                                                                            size="sm"
                                                                            disabled={
                                                                                isBusy ||
                                                                                !message.selectedMerchantId
                                                                            }
                                                                            onClick={() => {
                                                                                if (
                                                                                    message.selectedMerchantId
                                                                                ) {
                                                                                    selectMerchant(
                                                                                        message,
                                                                                        message.selectedMerchantId,
                                                                                    );
                                                                                }
                                                                            }}
                                                                        >
                                                                            Confirm
                                                                            selection
                                                                        </Button>
                                                                    </CardFooter>
                                                                </Card>
                                                            )}
                                                            {message.error && (
                                                                <MessageFooter className="gap-2">
                                                                    <span className="font-normal text-destructive">
                                                                        {
                                                                            message.error
                                                                        }
                                                                    </span>
                                                                    {!message.merchantSelection && (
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
                                                                    )}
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
                                if (
                                    isBusy ||
                                    awaitingMerchantSelection ||
                                    !userInput
                                ) {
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
                                                isBusy ||
                                                awaitingMerchantSelection ||
                                                !userInput.trim()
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
