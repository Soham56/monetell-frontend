import { ChevronDownIcon } from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
} from "@/components/ui/input-group";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { useHomeContext } from "@/features/main/context/main";
import { SEARCH_TYPES, type ValueOfSearchTypes } from "@/types/filter-types";

const TransactionSearchBar = () => {
    const { configurations, setConfigurations } = useHomeContext();
    const savedSearchType = Object.keys(configurations || {}).find((key) =>
        ["Transaction Details", "Payment Type", "Merchant Name"].includes(key),
    ) as ValueOfSearchTypes;
    const savedSearchQuery = configurations[savedSearchType];
    const [searchType, setSearchType] = useState<string>(
        savedSearchType || "Transaction Details",
    );
    const [query, setQuery] = useState<string>(savedSearchQuery || "");
    function handleQueryChange(e: React.ChangeEvent<HTMLInputElement>) {
        setQuery(e.target.value);
        setConfigurations((prev: any) => ({
            ...prev,
            [searchType]: e.target.value,
        }));
    }

    return (
        <div className="flex w-full max-w-md flex-col gap-4">
            <Label htmlFor="searchQuery">Search Transaction Query</Label>
            <InputGroup className="w-full max-w-sm bg-background [--radius:.7rem]">
                <InputGroupInput
                    placeholder="Type your search query"
                    className="text-sm"
                    value={query}
                    onChange={handleQueryChange}
                    id="searchQuery"
                />
                <InputGroupAddon align="inline-start">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <InputGroupButton
                                className="pr-1.5! text-xs"
                                variant="ghost"
                            >
                                {searchType}{" "}
                                <ChevronDownIcon className="size-3" />
                            </InputGroupButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            align="end"
                            className="[--radius:0.95rem]"
                            onClick={(e) => {
                                const newSearchType: ValueOfSearchTypes = (
                                    e.target as HTMLElement
                                ).innerText as ValueOfSearchTypes;
                                setSearchType(newSearchType);
                                setQuery(configurations[newSearchType] || "");
                            }}
                        >
                            <DropdownMenuItem>
                                {SEARCH_TYPES.TRANSACTION_DETAILS}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                {SEARCH_TYPES.PAYMENT_METHOD}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                {SEARCH_TYPES.MERCHANT_NAME}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </InputGroupAddon>
            </InputGroup>
        </div>
    );
};

export default TransactionSearchBar;
