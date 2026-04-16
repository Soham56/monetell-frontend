"use client";

import { useState } from "react";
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

export interface FileFilters {
    search: string;
    accounts: string[];
    status: string[];
}

interface FileFilterProps {
    onFiltersChange: (filters: FileFilters) => void;
    accounts?: string[];
    statuses?: string[];
}

export function FileFilter({
    onFiltersChange,
    accounts = ["Account A", "Account B", "Account C"],
    statuses = ["Active", "Inactive", "Pending", "Archived"],
}: FileFilterProps) {
    const [filters, setFilters] = useState<FileFilters>({
        search: "",
        accounts: [],
        status: [],
    });

    const handleSearchChange = (value: string) => {
        const newFilters = { ...filters, search: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const handleAccountToggle = (account: string) => {
        const newAccounts = filters.accounts.includes(account)
            ? filters.accounts.filter((a) => a !== account)
            : [...filters.accounts, account];
        const newFilters = { ...filters, accounts: newAccounts };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const handleStatusToggle = (status: string) => {
        const newStatuses = filters.status.includes(status)
            ? filters.status.filter((s) => s !== status)
            : [...filters.status, status];
        const newFilters = { ...filters, status: newStatuses };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    const handleReset = () => {
        const emptyFilters: FileFilters = {
            search: "",
            accounts: [],
            status: [],
        };
        setFilters(emptyFilters);
        onFiltersChange(emptyFilters);
    };

    const hasActiveFilters =
        filters.search ||
        filters.accounts.length > 0 ||
        filters.status.length > 0;

    return (
        <div className="space-y-4 rounded-lg border border-border bg-card p-4">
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
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2">
                            <span>Accounts</span>
                            {filters.accounts.length > 0 && (
                                <Badge
                                    variant="secondary"
                                    className="ml-1 h-5 w-5 rounded-full p-0 text-xs font-semibold leading-5"
                                >
                                    {filters.accounts.length}
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                        <DropdownMenuLabel>Select Accounts</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {accounts.map((account) => (
                            <DropdownMenuCheckboxItem
                                key={account}
                                checked={filters.accounts.includes(account)}
                                onCheckedChange={() =>
                                    handleAccountToggle(account)
                                }
                            >
                                {account}
                            </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                {/* Status Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2">
                            <span>Status</span>
                            {filters.status.length > 0 && (
                                <Badge
                                    variant="secondary"
                                    className="ml-1 h-5 w-5 rounded-full p-0 text-xs font-semibold leading-5"
                                >
                                    {filters.status.length}
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-56">
                        <DropdownMenuLabel>Select Status</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {statuses.map((status) => (
                            <DropdownMenuCheckboxItem
                                key={status}
                                checked={filters.status.includes(status)}
                                onCheckedChange={() =>
                                    handleStatusToggle(status)
                                }
                            >
                                {status}
                            </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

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
                                key={account}
                                variant="secondary"
                                className="gap-1.5"
                            >
                                <span className="text-xs">{account}</span>
                                <button
                                    onClick={() => handleAccountToggle(account)}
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
                                <span className="text-xs">{status}</span>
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
