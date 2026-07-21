"use client";

import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { getBankImage } from "@/utils/utils";
import { getStatusBadge } from "../utils";
import type { FileFilters, FileFilterProps } from "../types/files";

export function FileFilter({
    filters,
    setFilters,
    accounts,
    statuses,
    isAccountsError,
    isAccountsLoading,
    isdistinctStatusesError,
    isdistinctStatusesLoading,
}: FileFilterProps) {
    const handleSearchChange = (value: string) => {
        const newFilters = { ...filters, search: value };
        setFilters(newFilters);
    };

    const handleAccountToggle = (accountId: string) => {
        const newAccounts = filters.accounts.some(
            (a) => a.accountId === accountId,
        )
            ? filters.accounts.filter((a) => a.accountId !== accountId)
            : [
                  ...filters.accounts,
                  accounts.find((a) => a.accountId === accountId)!,
              ];
        const newFilters = { ...filters, accounts: newAccounts };
        setFilters(newFilters);
    };

    const handleStatusToggle = (status: string) => {
        const newStatuses = filters.status.includes(status)
            ? filters.status.filter((s) => s !== status)
            : [...filters.status, status];
        const newFilters = { ...filters, status: newStatuses };
        setFilters(newFilters);
    };

    const handleReset = () => {
        const emptyFilters: FileFilters = {
            search: "",
            accounts: [],
            status: [],
        };
        setFilters(emptyFilters);
    };

    const hasActiveFilters =
        filters.search ||
        filters.accounts.length > 0 ||
        filters.status.length > 0;

    return (
        <div className="space-y-4 rounded-lg border border-border bg-card p-4 mb-4">
            {/* Search Input */}
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search by file name..."
                    value={filters.search}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-2">
                {/* Accounts Dropdown */}
                {isAccountsLoading ? (
                    <Skeleton className="h-8 w-24" />
                ) : (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="inline-flex">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="gap-2"
                                            disabled={isAccountsError}
                                        >
                                            <span>Accounts</span>
                                            {!isAccountsError &&
                                                filters.accounts.length > 0 && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="ml-1 h-5 w-5 rounded-full p-0 text-xs font-semibold leading-5"
                                                    >
                                                        {
                                                            filters.accounts
                                                                .length
                                                        }
                                                    </Badge>
                                                )}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="start"
                                        className="w-56"
                                    >
                                        <DropdownMenuLabel>
                                            Select Accounts
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        {accounts.map(
                                            ({
                                                accountId,
                                                accountNumber,
                                                bankName,
                                            }) => (
                                                <DropdownMenuCheckboxItem
                                                    key={accountId}
                                                    checked={filters.accounts.some(
                                                        (a) =>
                                                            a.accountId ===
                                                            accountId,
                                                    )}
                                                    onCheckedChange={() =>
                                                        handleAccountToggle(
                                                            accountId,
                                                        )
                                                    }
                                                >
                                                    <div className="mr-2 flex items-center">
                                                        <Avatar className="mr-2 h-6 w-6">
                                                            <AvatarImage
                                                                src={getBankImage(
                                                                    bankName,
                                                                )}
                                                                alt={
                                                                    accountNumber
                                                                }
                                                            />
                                                            <AvatarFallback>
                                                                {accountNumber.slice(
                                                                    0,
                                                                    1,
                                                                )}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <span>
                                                            {accountNumber}
                                                        </span>
                                                    </div>
                                                </DropdownMenuCheckboxItem>
                                            ),
                                        )}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </TooltipTrigger>
                        {isAccountsError && (
                            <TooltipContent side="top">
                                Something went wrong
                            </TooltipContent>
                        )}
                    </Tooltip>
                )}

                {/* Status Dropdown */}
                {isdistinctStatusesLoading ? (
                    <Skeleton className="h-8 w-20" />
                ) : (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <div className="inline-flex">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="gap-2"
                                            disabled={isdistinctStatusesError}
                                        >
                                            <span>Status</span>
                                            {!isdistinctStatusesError &&
                                                filters.status.length > 0 && (
                                                    <Badge
                                                        variant="secondary"
                                                        className="ml-1 h-5 w-5 rounded-full p-0 text-xs font-semibold leading-5"
                                                    >
                                                        {filters.status.length}
                                                    </Badge>
                                                )}
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                        align="start"
                                        className="w-56"
                                    >
                                        <DropdownMenuLabel>
                                            Select Status
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        {statuses.map((status) => (
                                            <DropdownMenuCheckboxItem
                                                key={status}
                                                checked={filters.status.includes(
                                                    status,
                                                )}
                                                onCheckedChange={() =>
                                                    handleStatusToggle(status)
                                                }
                                            >
                                                {getStatusBadge(status)}
                                            </DropdownMenuCheckboxItem>
                                        ))}
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </TooltipTrigger>
                        {isdistinctStatusesError && (
                            <TooltipContent side="top">
                                Something went wrong
                            </TooltipContent>
                        )}
                    </Tooltip>
                )}

                {/* Reset Button */}
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleReset}
                        className="gap-2 text-muted-foreground hover:text-foreground"
                    >
                        <X className="h-4 w-4" />
                        Reset
                    </Button>
                )}
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
                <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                        {filters.search && (
                            <Badge variant="default" className="gap-1.5">
                                <span className="text-xs">
                                    Search: {filters.search}
                                </span>
                                <button
                                    onClick={() => handleSearchChange("")}
                                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-white/20"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        )}
                        {filters.accounts.map((account) => (
                            <Badge
                                key={account.accountId}
                                variant="secondary"
                                className="gap-1.5"
                            >
                                <span className="text-xs flex items-center gap-1.5">
                                    <Avatar className="h-4 w-4">
                                        <AvatarImage
                                            src={getBankImage(account.bankName)}
                                            alt={account.accountNumber}
                                        />
                                        <AvatarFallback>
                                            {account.accountNumber.slice(0, 1)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span>{account.accountNumber}</span>
                                </span>
                                <button
                                    onClick={() =>
                                        handleAccountToggle(account.accountId)
                                    }
                                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/20 dark:hover:bg-white/20"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                        {filters.status.map((status) => (
                            <Badge
                                key={status}
                                variant="secondary"
                                className="gap-1.5"
                            >
                                <span className="text-xs">
                                    {getStatusBadge(status)}
                                </span>
                                <button
                                    onClick={() => handleStatusToggle(status)}
                                    className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-black/20 dark:hover:bg-white/20"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
