"use client";

import {
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import {
    isDateString,
    isTimeBucket,
    type SpendingAnalyticsResponse,
} from "./spending-analytics";

const chartConfig = {
    totalSpending: {
        label: "Spending",
        color: "var(--chart-1)",
    },
} as const;

function formatAmount(value: number) {
    return new Intl.NumberFormat(undefined, {
        maximumFractionDigits: 2,
    }).format(value);
}

function formatDate(value: string, options: Intl.DateTimeFormatOptions) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(
        undefined,
        options,
    );
}

function formatPeriod(
    period: string,
    interval: SpendingAnalyticsResponse["groupingInterval"],
) {
    if (interval === "YEAR") return period;
    if (interval === "MONTH") {
        const [year, month] = period.split("-").map(Number);
        return new Date(year, month - 1, 1).toLocaleDateString(undefined, {
            month: "short",
            year: "numeric",
        });
    }
    if (!isDateString(period)) return period;
    return formatDate(period, { month: "short", day: "numeric" });
}

function getFilterLabel(filter: SpendingAnalyticsResponse["filter"]) {
    if (filter.type === "ALL") return "All spending";
    if (filter.type === "MERCHANT")
        return `Merchant · ${filter.merchantMasterId}`;
    return filter.category
        .split("_")
        .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
        .join(" ");
}

function getGroupingLabel(
    interval: SpendingAnalyticsResponse["groupingInterval"],
) {
    return {
        DAY: "Daily",
        WEEK: "Weekly",
        MONTH: "Monthly",
        YEAR: "Yearly",
    }[interval];
}

export function SpendingAnalyticsCard({
    response,
}: {
    response: SpendingAnalyticsResponse;
}) {
    const { dateRange, filter, groupingInterval, chartType, timeBuckets } =
        response;
    const rangeLabel = `${formatDate(dateRange.startDate, {
        month: "short",
        day: "numeric",
        year: "numeric",
    })} – ${formatDate(dateRange.endDate, {
        month: "short",
        day: "numeric",
        year: "numeric",
    })}`;

    const tooltip = ({
        active,
        payload,
    }: {
        active?: boolean;
        payload?: Array<{ payload?: unknown }>;
    }) => {
        const bucket = payload?.[0]?.payload;
        if (!active || !isTimeBucket(bucket)) return null;

        return (
            <div className="grid min-w-36 gap-1 rounded-lg border bg-background px-3 py-2 text-xs shadow-lg">
                <span className="font-medium">
                    {formatPeriod(bucket.period, groupingInterval)}
                </span>
                <span className="text-muted-foreground">
                    Spending:{" "}
                    <span className="font-mono text-foreground">
                        {formatAmount(bucket.totalSpending)}
                    </span>
                </span>
                <span className="text-muted-foreground">
                    Transactions:{" "}
                    <span className="font-mono text-foreground">
                        {formatAmount(bucket.transactionCount)}
                    </span>
                </span>
            </div>
        );
    };

    return (
        <Card className="w-full max-w-xl gap-0 overflow-hidden py-0">
            <CardHeader className="gap-3 px-4 pt-4 pb-0">
                <div>
                    <CardTitle className="text-base">
                        Spending over time
                    </CardTitle>
                    <CardDescription className="mt-1">
                        {getGroupingLabel(groupingInterval)} spending
                    </CardDescription>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>
                        <span className="font-medium text-foreground">
                            Date range:
                        </span>{" "}
                        {rangeLabel}
                    </span>
                    <span>
                        <span className="font-medium text-foreground">
                            Filter:
                        </span>{" "}
                        {getFilterLabel(filter)}
                    </span>
                </div>
            </CardHeader>
            <CardContent className="px-2 pt-4 pb-4">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-56 w-full"
                >
                    {chartType === "LINE" ? (
                        <LineChart
                            accessibilityLayer
                            data={timeBuckets}
                            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="period"
                                tickFormatter={(period: string) =>
                                    formatPeriod(period, groupingInterval)
                                }
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                minTickGap={24}
                            />
                            <YAxis
                                tickFormatter={formatAmount}
                                tickLine={false}
                                axisLine={false}
                                width={56}
                            />
                            <Tooltip content={tooltip} />
                            <Line
                                type="monotone"
                                dataKey="totalSpending"
                                stroke="var(--color-totalSpending)"
                                strokeWidth={2}
                                dot={{ r: 3 }}
                                activeDot={{ r: 5 }}
                            />
                        </LineChart>
                    ) : (
                        <BarChart
                            accessibilityLayer
                            data={timeBuckets}
                            margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
                        >
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="period"
                                tickFormatter={(period: string) =>
                                    formatPeriod(period, groupingInterval)
                                }
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                minTickGap={24}
                            />
                            <YAxis
                                tickFormatter={formatAmount}
                                tickLine={false}
                                axisLine={false}
                                width={56}
                            />
                            <Tooltip content={tooltip} />
                            <Bar
                                dataKey="totalSpending"
                                fill="var(--color-totalSpending)"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    )}
                </ChartContainer>
            </CardContent>
        </Card>
    );
}
