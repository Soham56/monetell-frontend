import { useState } from "react";
import {
    FileText,
    File,
    Search,
    Clock,
    XCircle,
    ChevronDown,
    Building2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { data } from "./data";
import { useQuery } from "@tanstack/react-query";
import { getFiles, getFileSummary } from "@/api/files.api";
import { SectionCards } from "@/components/section-cards";
import { TypographyH2 } from "@/components/page-heading";
import { FileFilter } from "./files-filter";

export function DocumentsPage() {
    const [pageInfo, setPageInfo] = useState({ pageSize: 10, pageNo: 0 });
    const [filters, setFilters] = useState({});
    const {
        isError: isFilesError,
        isLoading: isFilesLoading,
        data: fileDetails,
    } = useQuery({
        queryKey: ["files"],
        queryFn: () => getFiles(pageInfo.pageNo, pageInfo.pageSize),
    });
    const {
        isError: isFileSummaryError,
        isLoading: isFileSummaryLoading,
        data: fileSummary,
    } = useQuery({
        queryKey: ["fileSummary"],
        queryFn: () => getFileSummary(),
    });
    console.log(fileDetails, fileSummary);
    const documentCardDetails = [
        {
            cardDescription: "Total Documents",
            cardTitle: isFileSummaryError
                ? "NA"
                : fileSummary?.summary.totalFiles || 0,

            cardAction: (
                <Badge variant="outline">
                    <FileText className="size-4" />
                    Uploaded
                </Badge>
            ),

            cardFooter: (
                <>
                    <div className="flex gap-2 font-medium">
                        All uploaded statements <FileText className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Documents available for analysis
                    </div>
                </>
            ),
        },

        {
            cardDescription: "Connected Accounts",
            cardTitle: isFileSummaryError
                ? "NA"
                : fileSummary?.summary.totalAccounts || 0,

            cardAction: (
                <Badge variant="outline">
                    <Building2 className="size-4" />
                    Detected
                </Badge>
            ),

            cardFooter: (
                <>
                    <div className="flex gap-2 font-medium">
                        Accounts identified from files
                        <Building2 className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Your financial coverage across banks
                    </div>
                </>
            ),
        },

        {
            cardDescription: "Processed Documents",
            cardTitle: isFileSummaryError
                ? "NA"
                : fileSummary?.summary.totalProcessed || 0,

            cardAction: (
                <Badge variant="outline">
                    <CheckCircle2 className="size-4" />
                    Ready
                </Badge>
            ),

            cardFooter: (
                <>
                    <div className="flex gap-2 font-medium">
                        Analysis completed
                        <CheckCircle2 className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Transactions successfully extracted
                    </div>
                </>
            ),
        },

        {
            cardDescription: "Failed Documents",
            cardTitle: isFileSummaryError
                ? "NA"
                : fileSummary?.summary.totalFailed || 0,

            cardAction: (
                <Badge variant="outline">
                    <AlertCircle className="size-4" />
                    Needs Attention
                </Badge>
            ),

            cardFooter: (
                <>
                    <div className="flex gap-2 font-medium">
                        Processing issues detected
                        <AlertCircle className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Re-upload or review failed files
                    </div>
                </>
            ),
        },
    ];
    return (
        // <div className="min-h-screen bg-background">
        <div className="md:py-6 max-w-7xl">
            {/* Header */}
            <div className="mb-8 lg:px-6 px-4">
                <TypographyH2 text="Documents" />
                <p className="text-muted-foreground">
                    Manage and organize your transaction documents
                </p>
            </div>

            <SectionCards
                isLoading={isFileSummaryLoading}
                cardDetails={documentCardDetails}
            />

            <div className="container mx-auto px-6 py-4">
                <FileFilter onFiltersChange={() => {}} />
                <DataTable columns={columns} data={fileDetails?.files || []} />
            </div>
            {/* </div> */}
        </div>
    );
}
