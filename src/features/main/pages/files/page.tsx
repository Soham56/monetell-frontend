// import { useState } from "react";
import { FileText, Building2, CheckCircle2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { useQuery } from "@tanstack/react-query";
import {
    getDistinctAccounts,
    getDistinctStatus,
    getFiles,
    getFileSummary,
} from "@/features/main/pages/files/api/files.api";
import { SectionCards } from "@/components/section-cards";
import { TypographyH2 } from "@/components/page-heading";
import { FileFilter } from "./components/files-filter";
import { useState } from "react";
import type { FileFilters } from "./types/files";

export function DocumentsPage() {
    const [pagination, setPagination] = useState({
        pageSize: 10,
        pageIndex: 0,
    });
    const [filters, setFilters] = useState<FileFilters>({
        search: "",
        accounts: [],
        status: [],
    });
    const { data: fileDetails } = useQuery({
        queryKey: ["files", pagination, filters],
        queryFn: () =>
            getFiles(pagination.pageIndex, pagination.pageSize, filters),
    });
    const {
        isError: isFileSummaryError,
        isLoading: isFileSummaryLoading,
        data: fileSummary,
    } = useQuery({
        queryKey: ["fileSummary"],
        queryFn: () => getFileSummary(),
    });

    const {
        data: distinctAccounts,
        isLoading: isDistinctAccountsLoading,
        isError: isDistinctAccountsError,
    } = useQuery({
        queryKey: ["distinctAccounts"],
        queryFn: () => getDistinctAccounts(),
    });

    const {
        data: distinctStatuses,
        isLoading: isdistinctStatusesLoading,
        isError: isdistinctStatusesError,
    } = useQuery({
        queryKey: ["distinctStatuses"],
        queryFn: () => getDistinctStatus(),
    });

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
        <div className="my-2">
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

            <div className="my-4 lg:px-6 px-4">
                <FileFilter
                    filters={filters}
                    setFilters={setFilters}
                    accounts={distinctAccounts?.distinctAccounts || []}
                    statuses={distinctStatuses?.distinctStatuses || []}
                    isAccountsLoading={isDistinctAccountsLoading}
                    isAccountsError={isDistinctAccountsError}
                    isdistinctStatusesLoading={isdistinctStatusesLoading}
                    isdistinctStatusesError={isdistinctStatusesError}
                />
                <DataTable
                    columns={columns}
                    data={fileDetails?.files || []}
                    pagination={pagination}
                    setPagination={setPagination}
                    totalFiles={fileDetails?.totalFiles || 0}
                />
            </div>
        </div>
    );
}
