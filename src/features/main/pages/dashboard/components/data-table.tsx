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
    IconLayoutColumns,
} from "@tabler/icons-react";
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
    type Row,
    type VisibilityState,
} from "@tanstack/react-table";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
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
import { CircleX } from "lucide-react";
import { FilterButton } from "./filter-button";
import type { FilterConfigurations } from "@/types/filter-types";
import { fetchTransactions } from "../api/transactions.api";
import { useHomeContext } from "@/features/main/context/main";
import { transformConfigurations } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import { responseSchema } from "../types/api-response";
import { columns } from "./columns";

export function DataTable() {
    const { configurations, setConfigurations } = useHomeContext();
    const [appliedFilters, setAppliedFilters] =
        React.useState<FilterConfigurations>(configurations || {});
    const [rowSelection, setRowSelection] = React.useState({});
    const [columnVisibility, setColumnVisibility] =
        React.useState<VisibilityState>({});
    const [pagination, setPagination] = React.useState({
        pageIndex: 0,
        pageSize: 10,
    });

    const {
        data: { transactions: data, total } = { transactions: [], total: 0 },
        isLoading,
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

    console.log(appliedFilters);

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

function DraggableRow({ row }: { row: Row<z.infer<typeof responseSchema>> }) {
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
