"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
    Card,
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
import { useLoaderData } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";

export const description = "A multiple bar chart";

const chartConfig = {
    debit: {
        label: "debit",
        color: "var(--chart-2)",
    },
    credit: {
        label: "credit",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

export function ChartBarMultiple() {
    const { chartDetails } = useLoaderData<{
        chartDetails: { chartData: any[] };
    }>();
    const isMobile = useIsMobile();
    const [timeRange, setTimeRange] = useState("90d");
    const [chartData, setChartData] = useState(chartDetails?.chartData || []);

    // Calculate max value from the data
    const maxValue = Math.max(
        ...chartData.flatMap((item) => [item.debit || 0, item.credit || 0]),
    );
    const yAxisMax = maxValue * 1.1; // Add 10% padding at the top
    return (
        <Card>
            <CardHeader>
                <CardTitle>Bar Chart - Multiple</CardTitle>
                <CardDescription>January - June 2024</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer
                    config={chartConfig}
                    className="aspect-auto h-[250px] w-full"
                >
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            tickMargin={8}
                            minTickGap={32}
                            axisLine={false}
                            tickFormatter={(value) => {
                                const date = new Date(value);
                                return date.toLocaleDateString("en-IN", {
                                    month: "short",
                                    day: "numeric",
                                    year: "2-digit",
                                });
                            }}
                        />
                        <YAxis
                            domain={[0, yAxisMax]}
                            tick={false}
                            axisLine={false}
                            tickLine={false}
                            width={0}
                        />
                        <ChartTooltip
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
                        <Bar
                            dataKey="debit"
                            fill="var(--color-debit)"
                            radius={4}
                        />
                        <Bar
                            dataKey="credit"
                            fill="var(--color-credit)"
                            radius={4}
                        />
                    </BarChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2 text-sm">
                <div className="flex gap-2 leading-none font-medium">
                    Trending up by 5.2% this month{" "}
                    <TrendingUp className="h-4 w-4" />
                </div>
                <div className="leading-none text-muted-foreground">
                    Showing total visitors for the last 6 months
                </div>
            </CardFooter>
        </Card>
    );
}
