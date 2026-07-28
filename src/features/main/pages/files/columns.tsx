import { type ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import { FaFilePdf, FaFileCsv, FaFile } from "react-icons/fa6";
import { BsFiletypeXlsx } from "react-icons/bs";
import { EllipsisVertical, Download, Trash2, Eye } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { DataTableColumnHeader } from "@/components/data-table-column-header";
import { Checkbox } from "@/components/ui/checkbox";
import { getBankImage } from "@/utils/utils";
import { getStatusBadge } from "./utils";

export const file = z.object({
    original_name: z.string(),
    file_size: z.number(),
    content_type: z.string(),
    s3_url: z.string(),
    created_at: z.string(),
    status: z.enum(["completed", "processed", "failed"]),
    bank_accounts: z.object({
        masked_account_number: z.string(),
        bank_name: z.string(),
    }),
});

const getIcon = (contentType: string) => {
    if (contentType.includes("pdf")) {
        return <FaFilePdf />;
    } else if (contentType.includes("csv")) {
        return <FaFileCsv />;
    } else if (
        contentType.includes("xlsx") ||
        contentType.includes("xls") ||
        contentType.includes("spreadsheet") ||
        contentType.includes("excel")
    ) {
        return <BsFiletypeXlsx />;
    }
    return <FaFile />;
};

export const columns: ColumnDef<z.infer<typeof file>>[] = [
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
        accessorKey: "original_name",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="File Name" />
        ),
        cell: ({ row, getValue }) => {
            return (
                <div className="flex items-center gap-2">
                    {getIcon(row.original.content_type)}
                    {getValue() as string}
                </div>
            );
        },
        enableSorting: false,
    },
    {
        accessorKey: "file_size",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="File Size" />
        ),
        cell: ({ getValue }) => {
            const size = getValue() as number;
            if (size < 1024) return `${size} B`;
            else if (size < 1024 * 1024)
                return `${(size / 1024).toFixed(2)} KB`;
            else if (size < 1024 * 1024 * 1024)
                return `${(size / (1024 * 1024)).toFixed(2)} MB`;
            else return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;
        },
        enableSorting: false,
    },
    {
        accessorKey: "bank_accounts",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Bank Account" />
        ),
        cell: ({ getValue }) => {
            const account = getValue() as z.infer<typeof file>["bank_accounts"];
            return (
                <div className="flex items-center gap-2">
                    <img
                        src={getBankImage(account?.bank_name || "NA")}
                        alt={account?.bank_name || "NA"}
                        className="w-5 h-5"
                    />
                    <span className="text-sm">
                        {account?.masked_account_number}
                    </span>
                </div>
            );
        },
        enableSorting: false,
    },
    {
        accessorKey: "created_at",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Upload Date" />
        ),
        cell: ({ getValue }) => {
            const date = new Date(getValue() as string);
            return new Intl.DateTimeFormat("en-IN", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            }).format(date);
        },
        enableSorting: false,
    },
    {
        accessorKey: "status",
        header: ({ column }) => (
            <DataTableColumnHeader column={column} title="Status" />
        ),
        cell: ({ getValue }) => {
            const status = getValue() as string;
            return getStatusBadge(status);
        },
        enableSorting: false,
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
                        <EllipsisVertical />
                        <span className="sr-only">Open menu</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-32">
                    <DropdownMenuItem>
                        <Eye className="mr-1" />
                        View
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <Download className="mr-1" />
                        Download
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                        <Trash2 className="mr-1" />
                        Delete
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        ),
    },
];
