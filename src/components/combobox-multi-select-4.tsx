"use client";

import { ChevronsUpDown } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { useHomeContext } from "@/features/main/context/main";
import type { FilterConfigurations } from "@/types/filter-types";

export const title = "With Checkboxes Visible";

const categories = [
    { value: "electronics", label: "Electronics" },
    { value: "clothing", label: "Clothing" },
    { value: "books", label: "Books" },
    { value: "sports", label: "Sports" },
    { value: "home", label: "Home & Garden" },
];

const SelectCategory = () => {
    const { configurations, setConfigurations } = useHomeContext();
    const [open, setOpen] = useState(false);
    const [selectedValues, setSelectedValues] = useState<string[]>(
        configurations?.categories || [],
    );

    function handleCategorySelection(currentValue: string) {
        let values: string[] = [];
        if (selectedValues.includes(currentValue)) {
            values = selectedValues.filter((v) => v !== currentValue);
        } else {
            values = [...selectedValues, currentValue];
        }
        setSelectedValues(values);
        setConfigurations((prev: FilterConfigurations) => ({
            ...prev,
            categories: values,
        }));
    }

    return (
        <Popover onOpenChange={setOpen} open={open}>
            <PopoverTrigger asChild>
                <div className="flex w-full max-w-md flex-col gap-2">
                    <Label htmlFor="categories" className="px-1 mb-1">
                        Select Categories
                    </Label>
                    <Button
                        id="categories"
                        aria-expanded={open}
                        className="w-62.5 justify-between font-normal text-normal"
                        role="combobox"
                        variant="outline"
                    >
                        <span className="opacity-70">
                            {selectedValues.length > 0
                                ? `${selectedValues.length} categor${selectedValues.length > 1 ? "ies" : "y"}`
                                : "No categories selected"}
                        </span>
                        <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-40" />
                    </Button>
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-62.5 p-0">
                <Command>
                    <CommandInput placeholder="Search categories..." />
                    <CommandList>
                        <CommandEmpty>No category found.</CommandEmpty>
                        <CommandGroup>
                            {categories.map((category) => (
                                <CommandItem
                                    key={category.value}
                                    onSelect={handleCategorySelection}
                                    value={category.value}
                                >
                                    <Checkbox
                                        checked={selectedValues.includes(
                                            category.value,
                                        )}
                                        className="mr-2"
                                    />
                                    {category.label}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export default SelectCategory;
