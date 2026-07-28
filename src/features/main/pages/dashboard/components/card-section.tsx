import { fetchCardDetails } from "../api/transactions.api";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { formatCurrency, formatDate } from "@/utils/utils";
import { Badge } from "@/components/ui/badge";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { SectionCards } from "@/components/section-cards";

type Span = "week" | "month" | "year";

const CardSection = () => {
    const [span, setSpan] = useState<Span>("month");
    const { isLoading, isError, data } = useQuery({
        queryKey: ["cardDetails", span],
        queryFn: () => fetchCardDetails(span),
    });

    const cardDetails = [
        {
            cardDescription: "Total Outflow",
            cardTitle: isError ? "--" : formatCurrency(data?.totalOutflow || 0),
            cardAction: (
                <Badge variant="outline">
                    <IconTrendingDown />
                    Money Out
                </Badge>
            ),
            cardFooter: (
                <>
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Spending this {span}{" "}
                        <IconTrendingDown className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Total money outflow during {span}
                    </div>
                </>
            ),
        },
        {
            cardDescription: "Total Inflow",
            cardTitle: isError ? "--" : formatCurrency(data?.totalInflow || 0),
            cardAction: (
                <Badge variant="outline">
                    <IconTrendingUp />
                    Money In
                </Badge>
            ),
            cardFooter: (
                <>
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Income this {span} <IconTrendingUp className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Total money inflow during {span}
                    </div>
                </>
            ),
        },
        {
            cardDescription: "Remaining Balance",
            cardTitle: isError
                ? "--"
                : formatCurrency(data?.remainingBalance.balance || 0),
            cardAction: (
                <Badge variant="outline">
                    <IconTrendingUp />
                    Current
                </Badge>
            ),
            cardFooter: (
                <>
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        As of{" "}
                        {isError
                            ? "--"
                            : formatDate(
                                  data?.remainingBalance.date ||
                                      new Date().toISOString(),
                              )}
                        <IconTrendingUp className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Your current account balance
                    </div>
                </>
            ),
        },
        {
            cardDescription: "Today's Spend",
            cardTitle: isError ? "--" : formatCurrency(data?.todaySpend),
            cardAction: (
                <Badge variant="outline">
                    <IconTrendingDown />
                    Today
                </Badge>
            ),
            cardFooter: (
                <>
                    <div className="line-clamp-1 flex gap-2 font-medium">
                        Daily spending <IconTrendingDown className="size-4" />
                    </div>
                    <div className="text-muted-foreground">
                        Amount spent today
                    </div>
                </>
            ),
        },
    ];
    return (
        <div className="space-y-4">
            {/* Header with Title and Span Selector */}
            <div className="flex items-center justify-between px-4 lg:px-6">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <ToggleGroup
                    type="single"
                    value={span}
                    onValueChange={(value) => {
                        if (value) setSpan(value as Span);
                    }}
                    disabled={isLoading}
                    className="bg-muted p-1 rounded-lg"
                >
                    {(["week", "month", "year"] as const).map((duration) => (
                        <ToggleGroupItem
                            key={duration}
                            value={duration}
                            aria-label={duration}
                            className="capitalize data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-sm rounded px-3 py-1.5 transition-colors"
                        >
                            {duration}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
            </div>
            <SectionCards isLoading={isLoading} cardDetails={cardDetails} />
        </div>
    );
};
export default CardSection;
