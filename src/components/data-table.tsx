import * as React from "react";
import { type UniqueIdentifier } from "@dnd-kit/core";
import {
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
    IconChevronDown,
    IconChevronLeft,
    IconChevronRight,
    IconChevronsLeft,
    IconChevronsRight,
    IconCurrencyRupee,
    IconDotsVertical,
    IconLayoutColumns,
    IconTrendingUp,
    IconShoppingCart,
    IconCar,
    IconBulb,
    IconSoup,
    IconFirstAidKit,
    IconBook,
    IconTag,
} from "@tabler/icons-react";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    type ColumnDef,
    type Row,
    type VisibilityState,
} from "@tanstack/react-table";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { z } from "zod";

import { useIsMobile } from "@/hooks/use-mobile";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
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
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { ArrowDownRight, ArrowUpRight, CircleX } from "lucide-react";
import { FilterButton } from "./filter-button";
import type { FilterConfigurations } from "@/types/filter-types";
import { useLoaderData } from "react-router-dom";
import { fetchTransactions } from "@/api";
import { useHomeContext } from "@/app/home/context";
import { transformConfigurations } from "@/utils";
import { useQuery } from "@tanstack/react-query";

export const schema = z.object({
    id: z.number(),
    transaction_date: z.string(),
    transaction_type: z.string(),
    amount: z.number(),
    description: z.string(),
    category: z.string(),
    payment_method: z.string(),
    currency: z.string(),
});

const categoryIcons: Record<string, React.ReactNode> = {
    Groceries: <IconShoppingCart className="size-4" />,
    Food: <IconShoppingCart className="size-4" />,
    Transport: <IconCar className="size-4" />,
    Taxi: <IconCar className="size-4" />,
    Utilities: <IconBulb className="size-4" />,
    Entertainment: <IconSoup className="size-4" />,
    Shopping: <IconShoppingCart className="size-4" />,
    Healthcare: <IconFirstAidKit className="size-4" />,
    Education: <IconBook className="size-4" />,
};

export function DataTable() {
    // const { transactions } = useLoaderData();
    // console.log("Inside date table --->", transactions);
    const [appliedFilters, setAppliedFilters] =
        React.useState<FilterConfigurations>({});
    const [rowSelection, setRowSelection] = React.useState({});
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({});
    const [pagination, setPagination] = React.useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const { configurations, setConfigurations } = useHomeContext();

    const {
        data: { transactions: data, total } = { transactions: [], total: 0 },
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["transactions", pagination, appliedFilters],
        queryFn: async () => {
            const transformedConfigurations =
                transformConfigurations(configurations);
            const newData = await fetchTransactions({
                pageNo: pagination.pageIndex,
                pageSize: pagination.pageSize,
                ...transformedConfigurations,
            });
            return newData;
        },
    });

    // console.log("Transactions data in DataTable component:", transactions);

    console.log("columnVisibility--->", columnVisibility);
    // async function fetchTableData() {
    //     console.log("Fetching data with pagination: ", pagination);
    //     // setIsLoading(true);
    //     const transformedConfigurations =
    //         transformConfigurations(configurations);
    //     try {
    //         const newData = await fetchTransactions({
    //             pageNo: pagination.pageIndex,
    //             pageSize: pagination.pageSize,
    //             ...transformedConfigurations,
    //         });
    //         setData(newData.transactions);
    //         setTotal(newData.total);
    //     } catch (error) {
    //         console.error("Error fetching transactions:", error);
    //     } finally {
    //         // setIsLoading(false);
    //     }
    // }
    // React.useEffect(() => {
    //     fetchTableData();
    // }, [pagination, appliedFilters]);

    const dataIds = React.useMemo<UniqueIdentifier[]>(
        () => data?.map(({ id }: any) => id) || [],
        [data],
    );

    const table = useReactTable({
        data,
        columns,
        state: {
            columnVisibility,
            rowSelection,
            pagination,
        },
        getRowId: (row) => row.id.toString(),
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onColumnVisibilityChange: setColumnVisibility,
        manualPagination: true,
        rowCount: total,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isError) {
        return (
            <div className="text-red-500">
                Failed to load transactions. Please try again later.
            </div>
        );
    }

    return (
        <div className="flex w-full flex-col justify-start gap-4">
            <div className="flex items-center justify-between px-4 lg:px-6">
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                                <IconLayoutColumns />
                                <span className="hidden lg:inline">
                                    Customize Columns
                                </span>
                                <span className="lg:hidden">Columns</span>
                                <IconChevronDown />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56">
                            {table
                                .getAllColumns()
                                .filter(
                                    (column) =>
                                        typeof column.accessorFn !==
                                            "undefined" && column.getCanHide(),
                                )
                                .map((column) => {
                                    return (
                                        <DropdownMenuCheckboxItem
                                            key={column.id}
                                            className="capitalize"
                                            checked={column.getIsVisible()}
                                            onCheckedChange={(value) =>
                                                column.toggleVisibility(!!value)
                                            }
                                        >
                                            {column.id}
                                        </DropdownMenuCheckboxItem>
                                    );
                                })}
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <FilterButton setAppliedFilters={setAppliedFilters} />
                </div>
            </div>
            {appliedFilters && (
                <div className="flex flex-wrap gap-2 px-4 lg:px-6">
                    {Object.entries(appliedFilters).map(([key, value]) => {
                        let badge: string | React.ReactElement = "";
                        if (key === "amount") {
                            const amountFilter =
                                value as FilterConfigurations["amount"];
                            if (!amountFilter) return;
                            badge = `Amount is between ₹ ${amountFilter?.min} - ₹ ${amountFilter?.max}`;
                        } else if (key === "date") {
                            const dateFilter =
                                value as FilterConfigurations["date"];
                            if (!dateFilter) return;
                            badge = `Transaction Dates are between ${new Date(dateFilter.from).toLocaleDateString()} - ${new Date(dateFilter.to).toLocaleDateString()}`;
                        } else if (key === "categories") {
                            const value = appliedFilters["categories"];
                            if (!value) return;
                            badge = (
                                <Tooltip>
                                    <TooltipTrigger>
                                        {value.length} categories selected
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <ul className="list-disc pl-4">
                                            {value.map((category: string) => (
                                                <li key={category}>
                                                    {category}
                                                </li>
                                            ))}
                                        </ul>
                                    </TooltipContent>
                                </Tooltip>
                            );
                        } else {
                            badge = `${key} is ${value}`;
                        }
                        return (
                            <Badge
                                className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                                key={key}
                            >
                                {badge}{" "}
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="rounded-full bg-transparent p-0 hover:bg-red-100 focus:ring-0 h-6 w-6 hover:text-red-600 cursor-pointer"
                                    onClick={() => {
                                        delete configurations[
                                            key as keyof FilterConfigurations
                                        ];
                                        setConfigurations(configurations);
                                        setAppliedFilters({
                                            ...configurations,
                                        } as FilterConfigurations);
                                    }}
                                >
                                    <CircleX className="size-3" />
                                </Button>
                            </Badge>
                        );
                    })}
                </div>
            )}
            <div className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
                <div className="overflow-hidden rounded-lg border">
                    <Table>
                        <TableHeader className="bg-muted sticky top-0 z-10">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <TableRow key={headerGroup.id}>
                                    {headerGroup.headers.map((header) => {
                                        return (
                                            <TableHead
                                                key={header.id}
                                                colSpan={header.colSpan}
                                            >
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(
                                                          header.column
                                                              .columnDef.header,
                                                          header.getContext(),
                                                      )}
                                            </TableHead>
                                        );
                                    })}
                                </TableRow>
                            ))}
                        </TableHeader>
                        <TableBody className="**:data-[slot=table-cell]:first:w-8">
                            {isLoading ? (
                                Array.from({ length: pagination.pageSize }).map(
                                    (_, index) => (
                                        <SkeletonRow
                                            key={`skeleton-${index}`}
                                            columnsCount={
                                                columns.length -
                                                Object.values(columnVisibility)
                                                    .length
                                            }
                                        />
                                    ),
                                )
                            ) : table.getRowModel().rows?.length ? (
                                <SortableContext
                                    items={dataIds}
                                    strategy={verticalListSortingStrategy}
                                >
                                    {table.getRowModel().rows.map((row) => (
                                        <DraggableRow key={row.id} row={row} />
                                    ))}
                                </SortableContext>
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={columns.length}
                                        className="h-24 text-center"
                                    >
                                        No results.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
                <div className="flex items-center justify-between px-4">
                    <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
                        {table.getFilteredSelectedRowModel().rows.length} of{" "}
                        {table.getFilteredRowModel().rows.length} row(s)
                        selected.
                    </div>
                    <div className="flex w-full items-center gap-8 lg:w-fit">
                        <div className="hidden items-center gap-2 lg:flex">
                            <Label
                                htmlFor="rows-per-page"
                                className="text-sm font-medium"
                            >
                                Rows per page
                            </Label>
                            <Select
                                value={`${table.getState().pagination.pageSize}`}
                                onValueChange={(value) => {
                                    table.setPageSize(Number(value));
                                }}
                            >
                                <SelectTrigger
                                    size="sm"
                                    className="w-20"
                                    id="rows-per-page"
                                >
                                    <SelectValue
                                        placeholder={
                                            table.getState().pagination.pageSize
                                        }
                                    />
                                </SelectTrigger>
                                <SelectContent side="top">
                                    {[10, 20, 30, 40, 50].map((pageSize) => (
                                        <SelectItem
                                            key={pageSize}
                                            value={`${pageSize}`}
                                        >
                                            {pageSize}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex w-fit items-center justify-center text-sm font-medium">
                            Page {table.getState().pagination.pageIndex + 1} of{" "}
                            {table.getPageCount()}
                        </div>
                        <div className="ml-auto flex items-center gap-2 lg:ml-0">
                            <Button
                                variant="outline"
                                className="hidden h-8 w-8 p-0 lg:flex"
                                onClick={() => table.setPageIndex(0)}
                                disabled={!table.getCanPreviousPage()}
                            >
                                <span className="sr-only">
                                    Go to first page
                                </span>
                                <IconChevronsLeft />
                            </Button>
                            <Button
                                variant="outline"
                                className="size-8"
                                size="icon"
                                onClick={() => table.previousPage()}
                                disabled={!table.getCanPreviousPage()}
                            >
                                <span className="sr-only">
                                    Go to previous page
                                </span>
                                <IconChevronLeft />
                            </Button>
                            <Button
                                variant="outline"
                                className="size-8"
                                size="icon"
                                onClick={() => table.nextPage()}
                                disabled={!table.getCanNextPage()}
                            >
                                <span className="sr-only">Go to next page</span>
                                <IconChevronRight />
                            </Button>
                            <Button
                                variant="outline"
                                className="hidden size-8 lg:flex"
                                size="icon"
                                onClick={() =>
                                    table.setPageIndex(table.getPageCount() - 1)
                                }
                                disabled={!table.getCanNextPage()}
                            >
                                <span className="sr-only">Go to last page</span>
                                <IconChevronsRight />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const getCategoryIcon = (category: string) => {
    return categoryIcons[category] || <IconTag className="size-4" />;
};

const columns: ColumnDef<z.infer<typeof schema>>[] = [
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
        cell: ({ row }) => (
            <div className="flex items-center justify-start gap-2">
                <span className="text-muted-foreground">
                    {getCategoryIcon(row.original.category)}
                </span>
                <span className="text-sm">{row.original.category}</span>
            </div>
        ),
    },
    {
        accessorKey: "paymentMethod",
        header: "Payment Method",
        cell: ({ row }) => (
            <span className="text-sm">{row.original.payment_method}</span>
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
                    <DropdownMenuItem>Make a copy</DropdownMenuItem>
                    <DropdownMenuItem>Favorite</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
    },
];

function SkeletonRow({ columnsCount }: { columnsCount: number }) {
    return (
        <TableRow>
            {Array.from({ length: columnsCount }).map((_, index) => (
                <TableCell key={index} className="py-4">
                    <Skeleton className="h-6 w-full" />
                </TableCell>
            ))}
        </TableRow>
    );
}

function DraggableRow({ row }: { row: Row<z.infer<typeof schema>> }) {
    const { transform, transition } = useSortable({
        id: row.original.id,
    });

    return (
        <TableRow
            data-state={row.getIsSelected() && "selected"}
            style={{
                transform: CSS.Transform.toString(transform),
                transition: transition,
            }}
        >
            {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
            ))}
        </TableRow>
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

function TableCellViewer({ item }: { item: z.infer<typeof schema> }) {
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
