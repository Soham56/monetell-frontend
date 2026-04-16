"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { CalendarIcon } from "lucide-react";
import { format, subDays } from "date-fns";
import { type DateRange } from "react-day-picker";
import { ButtonGroup } from "@/components/ui/button-group";

import { useIsMobile } from "@/hooks/use-mobile";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useLoaderData } from "react-router-dom";
import { fetchChartDetails } from "@/api";
import { useQuery } from "@tanstack/react-query";

export const description = "An interactive area chart";

const chartConfig = {
    transactions: {
        label: "Transactions",
    },
    credit: {
        label: "Credit",
        color: "var(--chart-2)",
    },
    debit: {
        label: "Debit",
        color: "var(--destructive)",
    },
} satisfies ChartConfig;

export function ChartAreaInteractive() {
    // const { chartDetails } = useLoaderData();
    const [timeRange, setTimeRange] = React.useState("7d");
    const [dateRange, setDateRange] = React.useState<DateRange | undefined>(
        undefined,
    );

    const {
        isLoading,
        isError,
        data: { chartData } = { chartData: [] },
    } = useQuery({
        queryKey: ["chartDetails", dateRange],
        queryFn: () =>
            fetchChartDetails(
                dateRange?.from || subDays(new Date(), 7),
                dateRange?.to || new Date(),
            ),
    });

    // const [chartData, setChartData] = React.useState(
    //     chartDetails?.chartData || [],
    // );
    const handleDateChange = async (selectedRange: DateRange | undefined) => {
        console.log("Selected date range: ", selectedRange);
        // setIsLoading(true);
        // try {
        //     if (selectedRange?.from && selectedRange?.to) {
        //         const newChartData = await fetchChartDetails(
        //             selectedRange.from,
        //             selectedRange.to,
        //         );
        //         console.log("fetched new chart data", newChartData);
        //         setChartData(newChartData?.chartData || []);
        //     }
        // } catch (error) {
        //     console.error("Error fetching chart details: ", error);
        // } finally {
        //     // setIsLoading(false);
        // }
        setDateRange(selectedRange);
        // return selectedRange;
    };

    const handleTimeRangeChange = (event: React.MouseEvent<HTMLDivElement>) => {
        const range = (event.target as HTMLButtonElement).value;
        console.log("Selected time range: ", range);
        if (range === "30d") {
            handleDateChange({
                from: subDays(new Date(), 30),
                to: new Date(),
            });
        } else if (range === "7d") {
            handleDateChange({
                from: subDays(new Date(), 7),
                to: new Date(),
            });
        }
        setTimeRange(range);
    };

    if (isError) {
        return (
            <div className="text-red-500">
                Failed to load chart data. Please try again later.
            </div>
        );
    }

    return (
        <Card className="@container/card">
            <CardHeader>
                <CardTitle>Transaction Overview</CardTitle>
                <CardDescription>
                    <span className="hidden @[540px]/card:block">
                        Select date range to view transactional overview
                    </span>
                    <span className="@[540px]/card:hidden">
                        Select date range
                    </span>
                </CardDescription>
                <CardAction>
                    <ButtonGroup
                        className="hidden @[767px]/card:flex"
                        onClick={handleTimeRangeChange}
                    >
                        <Button
                            value="30d"
                            variant={
                                timeRange === "30d" ? "default" : "outline"
                            }
                        >
                            Last 30 days
                        </Button>
                        <Button
                            value="7d"
                            variant={timeRange === "7d" ? "default" : "outline"}
                        >
                            Last 7 days
                        </Button>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    value="custom"
                                    variant={
                                        timeRange === "custom"
                                            ? "default"
                                            : "outline"
                                    }
                                >
                                    <CalendarIcon className="h-4 w-4" />
                                    {dateRange?.from ? (
                                        dateRange.to ? (
                                            <span className="flex items-center gap-1 text-xs">
                                                {format(
                                                    dateRange.from,
                                                    "MMM dd yyyy",
                                                )}{" "}
                                                →{" "}
                                                {format(
                                                    dateRange.to,
                                                    "MMM dd yyyy",
                                                )}
                                            </span>
                                        ) : (
                                            <span className="text-xs">
                                                {format(
                                                    dateRange.from,
                                                    "MMM dd yyyy",
                                                )}
                                            </span>
                                        )
                                    ) : (
                                        "Pick dates"
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar
                                    mode="range"
                                    defaultMonth={dateRange?.from}
                                    selected={dateRange}
                                    onSelect={handleDateChange}
                                    captionLayout="dropdown"
                                    disabled={(checkDate) =>
                                        checkDate > new Date() ||
                                        checkDate < new Date("1900-01-01")
                                    }
                                />
                            </PopoverContent>
                        </Popover>
                    </ButtonGroup>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button className="flex w-full @[767px]/card:hidden">
                                <CalendarIcon className="h-4 w-4" />
                                {dateRange?.from ? (
                                    dateRange.to ? (
                                        <span className="text-xs">
                                            {format(
                                                dateRange.from,
                                                "MMM dd yyyy",
                                            )}{" "}
                                            →{" "}
                                            {format(
                                                dateRange.to,
                                                "MMM dd yyyy",
                                            )}
                                        </span>
                                    ) : (
                                        <span className="text-xs">
                                            {format(
                                                dateRange.from,
                                                "MMM dd yyyy",
                                            )}
                                        </span>
                                    )
                                ) : (
                                    "Pick dates"
                                )}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Card className="mx-auto w-fit max-w-[300px] @[767px]/card:hidden">
                                <CardContent>
                                    <Calendar
                                        mode="range"
                                        defaultMonth={dateRange?.from}
                                        selected={dateRange}
                                        onSelect={handleDateChange}
                                        captionLayout="dropdown"
                                        disabled={(checkDate) =>
                                            checkDate > new Date() ||
                                            checkDate < new Date("1900-01-01")
                                        }
                                    />
                                </CardContent>
                                <CardFooter className="flex flex-wrap gap-2 border-t">
                                    {[
                                        { label: "Last 7 days", value: 7 },
                                        { label: "Last 30 days", value: 30 },
                                    ].map((preset) => (
                                        <Button
                                            key={preset.value}
                                            variant="outline"
                                            size="sm"
                                            className="flex-1"
                                            onClick={() => {
                                                const newDate = subDays(
                                                    new Date(),
                                                    preset.value,
                                                );
                                                handleDateChange({
                                                    from: newDate,
                                                    to: new Date(),
                                                });
                                            }}
                                        >
                                            {preset.label}
                                        </Button>
                                    ))}
                                </CardFooter>
                            </Card>
                        </PopoverContent>
                    </Popover>
                </CardAction>
            </CardHeader>
            <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
                {isLoading ? (
                    <div className="space-y-3">
                        <div className="space-y-2">
                            <Skeleton className="h-[250px] w-full rounded-lg" />
                        </div>
                        <div className="flex gap-2 pt-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                    </div>
                ) : (
                    <ChartContainer
                        config={chartConfig}
                        className="aspect-auto h-[250px] w-full"
                    >
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient
                                    id="fillDesktop"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-credit)"
                                        stopOpacity={1.0}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-credit)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                                <linearGradient
                                    id="fillMobile"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="5%"
                                        stopColor="var(--color-debit)"
                                        stopOpacity={0.8}
                                    />
                                    <stop
                                        offset="95%"
                                        stopColor="var(--color-debit)"
                                        stopOpacity={0.1}
                                    />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={8}
                                minTickGap={32}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return date.toLocaleDateString("en-IN", {
                                        month: "short",
                                        day: "numeric",
                                        year: "2-digit",
                                    });
                                }}
                            />
                            {/* <YAxis
                                domain={[-1000, 9000]}
                                tickLine={false}
                                axisLine={false}
                                tick={false}
                                width={0}
                            /> */}
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        labelFormatter={(value) => {
                                            return new Date(
                                                value,
                                            ).toLocaleDateString("en-IN", {
                                                month: "short",
                                                day: "numeric",
                                                year: "2-digit",
                                            });
                                        }}
                                        indicator="dot"
                                    />
                                }
                            />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Area
                                dataKey="debit"
                                type="natural"
                                fill="url(#fillMobile)"
                                stroke="var(--color-debit)"
                                stackId="a"
                            />
                            <Area
                                dataKey="credit"
                                type="natural"
                                fill="url(#fillDesktop)"
                                stroke="var(--color-credit)"
                                stackId="a"
                            />
                        </AreaChart>
                    </ChartContainer>
                )}
            </CardContent>
        </Card>
    );
}
