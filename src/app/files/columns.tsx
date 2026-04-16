import { type ColumnDef } from "@tanstack/react-table";
import { z } from "zod";
import { FaFilePdf, FaFileCsv, FaFile } from "react-icons/fa6";
import { BsFiletypeXlsx } from "react-icons/bs";
import sbi from "../../assets/sbi-logo.png";
import defaultBank from "../../assets/bank.png";
import { Badge } from "@/components/ui/badge";
import {
    CheckCircle2,
    Clock,
    XCircle,
    EllipsisVertical,
    Download,
    Trash2,
    Eye,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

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

const getBankImage = (bankName: string) => {
    if (bankName === "state bank of india") return sbi;
    return defaultBank;
};

const getStatusBadge = (status: string) => {
    switch (status) {
        case "completed":
            return (
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Completed
                </Badge>
            );
        case "processing":
            return (
                <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    Processing
                </Badge>
            );
        case "failed":
            return (
                <Badge variant="destructive">
                    <XCircle className="h-3 w-3 mr-1" />
                    Failed
                </Badge>
            );
        default:
            return null;
    }
};

export const columns: ColumnDef<z.infer<typeof file>>[] = [
    {
        accessorKey: "original_name",
        header: "File Name",
        cell: ({ row, getValue }) => {
            return (
                <div className="flex items-center gap-2">
                    {getIcon(row.original.content_type)}
                    {getValue() as string}
                </div>
            );
        },
    },
    {
        accessorKey: "file_size",
        header: "File Size",
        cell: ({ getValue }) => {
            const size = getValue() as number;
            if (size < 1024) return `${size} B`;
            else if (size < 1024 * 1024)
                return `${(size / 1024).toFixed(2)} KB`;
            else if (size < 1024 * 1024 * 1024)
                return `${(size / (1024 * 1024)).toFixed(2)} MB`;
            else return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;
        },
    },
    {
        accessorKey: "bank_accounts",
        header: "Bank Account",
        cell: ({ getValue }) => {
            const account = getValue() as z.infer<typeof file>["bank_accounts"];
            return (
                <div className="flex items-center gap-2">
                    <img
                        src={getBankImage(account.bank_name)}
                        alt={account.bank_name}
                        className="w-5 h-5"
                    />
                    <span className="text-sm">
                        {account.masked_account_number}
                    </span>
                </div>
            );
        },
    },
    {
        accessorKey: "created_at",
        header: "Upload Date",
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
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ getValue }) => {
            const status = getValue() as string;
            return getStatusBadge(status);
        },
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
