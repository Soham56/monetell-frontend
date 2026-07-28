import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { SlidersHorizontal } from "lucide-react";
import AmountSelector from "../../../../../components/slider-range-2";
import { DatePickerWithRange } from "../../../../../components/range-picker";
import SelectCategory from "../../../../../components/combobox-multi-select-4";
import TransactionSearchBar from "../../../../../components/input-group-dropdown-2";
import { useHomeContext } from "@/features/main/context/main";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroupSpacing } from "../../../../../components/toggle-transaction-type";
import type { FilterConfigurations } from "@/types/filter-types";
import { toast } from "sonner";

export function FilterButton({
    setAppliedFilters,
}: {
    setAppliedFilters: React.Dispatch<
        React.SetStateAction<FilterConfigurations>
    >;
}) {
    const { configurations } = useHomeContext();
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);

    async function handleApplyFilter() {
        try {
            setIsLoading(true);
            setAppliedFilters(configurations);
            setOpen(false);
        } catch (error) {
            console.error("Error applying filters:", error);
            toast.error(
                <p className="text-red-600">
                    Failed to apply filters. Please try again.
                </p>,
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Sheet open={open} onOpenChange={() => setOpen(!open)}>
            <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="cursor-pointer">
                    <SlidersHorizontal />
                    <span className="hidden lg:inline">Filter</span>
                </Button>
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Filter Transactions</SheetTitle>
                    <SheetDescription>
                        Set your filter criteria to narrow down transactions.
                        Click apply when you're done.
                    </SheetDescription>
                </SheetHeader>
                <div className="grid flex-1 auto-rows-min gap-6 px-4 overflow-y-auto">
                    <DatePickerWithRange />
                    <ToggleGroupSpacing />
                    <AmountSelector />
                    <SelectCategory />
                    <TransactionSearchBar />
                </div>
                <SheetFooter>
                    <Button
                        type="submit"
                        className="cursor-pointer"
                        onClick={handleApplyFilter}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Spinner data-icon="inline-start" />
                                Applying...
                            </>
                        ) : (
                            "Apply Filter"
                        )}
                    </Button>
                    <SheetClose asChild>
                        <Button variant="outline">Close</Button>
                    </SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
