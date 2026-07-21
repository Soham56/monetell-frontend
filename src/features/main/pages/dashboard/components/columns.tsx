import { getCategoryIcon } from "@/features/main/category-icon";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { responseSchema } from "../types/api-response";
import type z from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import {
    IconCurrencyRupee,
    IconDotsVertical,
    IconTrendingUp,
} from "@tabler/icons-react";
import { type ColumnDef } from "@tanstack/react-table";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import { useIsMobile } from "@/hooks/use-mobile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";

import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export const columns: ColumnDef<z.infer<typeof responseSchema>>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                />
            </div>
        ),
        cell: ({ row }) => (
            <div className="flex items-center justify-center">
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            </div>
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "transactionDate",
        header: "Transaction Date",
        cell: ({ row }) => {
            return <TableCellViewer item={row.original} />;
        },
        enableHiding: false,
    },
    {
        accessorKey: "transactionType",
        header: "Transaction Type",
        cell: ({ row }) => (
            <div className="">
                <div className="flex flex-wrap gap-2">
                    {row.original.transaction_type === "debit" ? (
                        <Badge variant="secondary" className="text-red-500">
                            <ArrowUpRight data-icon="inline-start" />
                            Debit
                        </Badge>
                    ) : (
                        <Badge variant="secondary" className="text-green-500">
                            <ArrowDownRight data-icon="inline-start" />
                            Credit
                        </Badge>
                    )}
                </div>
            </div>
        ),
    },
    {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
            <Badge variant="outline" className="text-muted-foreground px-1.5">
                {row.original.transaction_type === "credit" ? (
                    <span className="text-green-500">
                        <IconCurrencyRupee className="inline size-4 mr-0.5" />{" "}
                        {row.original.amount}
                    </span>
                ) : (
                    <span className="text-red-500">
                        <IconCurrencyRupee className="inline size-4 mr-0.5" />{" "}
                        {row.original.amount}
                    </span>
                )}
            </Badge>
        ),
    },
    {
        accessorKey: "transactionDetails",
        header: () => <div className="w-full">Transaction Details</div>,
        cell: ({ row }) => (
            <Tooltip>
                <TooltipTrigger asChild>
                    <code className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm ">
                        {row.original.description.length > 30
                            ? row.original.description.substring(0, 30) + "..."
                            : row.original.description}
                    </code>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs">
                    <p>{row.original.description}</p>
                </TooltipContent>
            </Tooltip>
        ),
    },
    {
        accessorKey: "category",
        header: () => <div className="w-full">Category</div>,
        cell: ({ row }) => {
            return (
                <div className="flex items-center justify-start gap-2">
                    <span className="text-muted-foreground">
                        {getCategoryIcon(
                            row.original?.merchant_master?.category ||
                                "Not found",
                        )}
                    </span>
                    <span className="text-sm">
                        {row.original?.merchant_master?.category || "Not found"}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "paymentMethod",
        header: "Payment Method",
        cell: ({ row }) => (
            <span className="text-sm">{row.original.payment_method}</span>
        ),
    },
    {
        accessorKey: "merchantName",
        header: "Merchant Name",
        cell: ({ row }) => (
            <span className="text-sm">
                {row.original?.merchant_master?.normalized_name || "Not found"}
            </span>
        ),
    },
    {
        id: "actions",
        cell: () => (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
                        size="icon"
                    >
                        <IconDotsVertical />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive">
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
    },
];

function TableCellViewer({ item }: { item: z.infer<typeof responseSchema> }) {
    const isMobile = useIsMobile();

    return (
        <Drawer direction={isMobile ? "bottom" : "right"}>
            <DrawerTrigger asChild>
                <Button
                    variant="link"
                    className="text-foreground w-fit px-0 text-left"
                >
                    {new Date(item.transaction_date).toLocaleDateString(
                        "en-IN",
                        {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                        },
                    )}
                </Button>
            </DrawerTrigger>
            <DrawerContent>
                <DrawerHeader className="gap-1">
                    <DrawerTitle>
                        {new Date(item.transaction_date).toLocaleDateString(
                            "en-IN",
                            {
                                weekday: "short",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            },
                        )}
                    </DrawerTitle>
                    <DrawerDescription>
                        Showing total visitors for the last 6 months
                    </DrawerDescription>
                </DrawerHeader>
                <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
                    {!isMobile && (
                        <>
                            <ChartContainer config={chartConfig}>
                                <AreaChart
                                    accessibilityLayer
                                    data={chartData}
                                    margin={{
                                        left: 0,
                                        right: 10,
                                    }}
                                >
                                    <CartesianGrid vertical={false} />
                                    <XAxis
                                        dataKey="month"
                                        tickLine={false}
                                        axisLine={false}
                                        tickMargin={8}
                                        tickFormatter={(value) =>
                                            value.slice(0, 3)
                                        }
                                        hide
                                    />
                                    <ChartTooltip
                                        cursor={false}
                                        content={
                                            <ChartTooltipContent indicator="dot" />
                                        }
                                    />
                                    <Area
                                        dataKey="mobile"
                                        type="natural"
                                        fill="var(--color-mobile)"
                                        fillOpacity={0.6}
                                        stroke="var(--color-mobile)"
                                        stackId="a"
                                    />
                                    <Area
                                        dataKey="desktop"
                                        type="natural"
                                        fill="var(--color-desktop)"
                                        fillOpacity={0.4}
                                        stroke="var(--color-desktop)"
                                        stackId="a"
                                    />
                                </AreaChart>
                            </ChartContainer>
                            <Separator />
                            <div className="grid gap-2">
                                <div className="flex gap-2 leading-none font-medium">
                                    Trending up by 5.2% this month{" "}
                                    <IconTrendingUp className="size-4" />
                                </div>
                                <div className="text-muted-foreground">
                                    Showing total visitors for the last 6
                                    months. This is just some random text to
                                    test the layout. It spans multiple lines and
                                    should wrap around.
                                </div>
                            </div>
                            <Separator />
                        </>
                    )}
                    <form className="flex flex-col gap-4">
                        <div className="flex flex-col gap-3">
                            <Label htmlFor="header">Header</Label>
                            <Input
                                id="header"
                                defaultValue={item.transaction_date}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="type">Type</Label>
                                <Select defaultValue={item.transaction_type}>
                                    <SelectTrigger id="type" className="w-full">
                                        <SelectValue placeholder="Select a type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Table of Contents">
                                            Table of Contents
                                        </SelectItem>
                                        <SelectItem value="Executive Summary">
                                            Executive Summary
                                        </SelectItem>
                                        <SelectItem value="Technical Approach">
                                            Technical Approach
                                        </SelectItem>
                                        <SelectItem value="Design">
                                            Design
                                        </SelectItem>
                                        <SelectItem value="Capabilities">
                                            Capabilities
                                        </SelectItem>
                                        <SelectItem value="Focus Documents">
                                            Focus Documents
                                        </SelectItem>
                                        <SelectItem value="Narrative">
                                            Narrative
                                        </SelectItem>
                                        <SelectItem value="Cover Page">
                                            Cover Page
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="status">Status</Label>
                                <Select defaultValue={item.transaction_type}>
                                    <SelectTrigger
                                        id="status"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Select a status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Done">
                                            Done
                                        </SelectItem>
                                        <SelectItem value="In Progress">
                                            In Progress
                                        </SelectItem>
                                        <SelectItem value="Not Started">
                                            Not Started
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="target">Target</Label>
                                <Input id="target" defaultValue={item.amount} />
                            </div>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="limit">Limit</Label>
                                <Input id="limit" defaultValue={item.amount} />
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <Label htmlFor="reviewer">Reviewer</Label>
                            <Select defaultValue={item.payment_method}>
                                <SelectTrigger id="reviewer" className="w-full">
                                    <SelectValue placeholder="Select a reviewer" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Eddie Lake">
                                        Eddie Lake
                                    </SelectItem>
                                    <SelectItem value="Jamik Tashpulatov">
                                        Jamik Tashpulatov
                                    </SelectItem>
                                    <SelectItem value="Emily Whalen">
                                        Emily Whalen
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </form>
                </div>
                <DrawerFooter>
                    <Button>Submit</Button>
                    <DrawerClose asChild>
                        <Button variant="outline">Done</Button>
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}

const chartData = [
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
    { month: "March", desktop: 237, mobile: 120 },
    { month: "April", desktop: 73, mobile: 190 },
    { month: "May", desktop: 209, mobile: 130 },
    { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
    desktop: {
        label: "Desktop",
        color: "var(--primary)",
    },
    mobile: {
        label: "Mobile",
        color: "var(--primary)",
    },
} satisfies ChartConfig;
