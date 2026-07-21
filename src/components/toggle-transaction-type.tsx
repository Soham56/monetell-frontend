import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Label } from "@/components/ui/label";
import { useHomeContext } from "@/features/main/context/main";

export function ToggleGroupSpacing() {
    const { configurations, setConfigurations } = useHomeContext();
    function handleTransactionTypeChange(value: string) {
        setConfigurations((prev: any) => ({
            ...prev,
            ["Transaction Type"]: value,
        }));
    }
    return (
        <div className="flex w-full max-w-md flex-col gap-4">
            <Label htmlFor="transactionType">Select Transaction Type</Label>
            <ToggleGroup
                type="single"
                size="sm"
                defaultValue={configurations?.["Transaction Type"] || "all"}
                variant="outline"
                spacing={2}
                id="transactionType"
                onValueChange={handleTransactionTypeChange}
            >
                <ToggleGroupItem value="all" aria-label="Toggle all">
                    All
                </ToggleGroupItem>
                <ToggleGroupItem value="credit" aria-label="Toggle credit">
                    Credit
                </ToggleGroupItem>
                <ToggleGroupItem value="debit" aria-label="Toggle debit">
                    Debit
                </ToggleGroupItem>
            </ToggleGroup>
        </div>
    );
}
