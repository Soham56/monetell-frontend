const transactionCategories = [
    "FOOD",
    "GROCERIES",
    "SHOPPING",
    "TRAVEL",
    "UTILITIES",
    "ENTERTAINMENT",
    "HEALTH_AND_WELLNESS",
    "EDUCATION",
    "HOUSING",
    "INSURANCE",
    "FINANCIAL_SERVICES",
    "TELECOM",
    "GOVERNMENT",
    "UNKNOWN",
] as const;

export type TransactionCategory = (typeof transactionCategories)[number];

export type SpendingAnalyticsTimeBucket = {
    period: string;
    totalSpending: number;
    transactionCount: number;
};

export type SpendingAnalyticsResponse = {
    type: "SPENDING_ANALYTICS";
    filter:
        | { type: "ALL" }
        | { type: "MERCHANT"; merchantMasterId: string }
        | { type: "CATEGORY"; category: TransactionCategory };
    dateRange: {
        startDate: string;
        endDate: string;
    };
    groupingInterval: "DAY" | "WEEK" | "MONTH" | "YEAR";
    chartType: "LINE" | "BAR";
    timeBuckets: SpendingAnalyticsTimeBucket[];
};

export type SpendingAnalyticsToolData = {
    name: string;
    data: SpendingAnalyticsResponse;
};

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

export function isDateString(value: unknown): value is string {
    return (
        typeof value === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        !Number.isNaN(new Date(`${value}T00:00:00`).getTime())
    );
}

export function isTimeBucket(
    value: unknown,
): value is SpendingAnalyticsTimeBucket {
    return (
        isRecord(value) &&
        typeof value.period === "string" &&
        typeof value.totalSpending === "number" &&
        Number.isFinite(value.totalSpending) &&
        typeof value.transactionCount === "number" &&
        Number.isFinite(value.transactionCount)
    );
}

function isSpendingFilter(
    value: unknown,
): value is SpendingAnalyticsResponse["filter"] {
    if (!isRecord(value) || typeof value.type !== "string") return false;
    if (value.type === "ALL") return true;
    if (value.type === "MERCHANT") {
        return typeof value.merchantMasterId === "string";
    }
    return (
        value.type === "CATEGORY" &&
        typeof value.category === "string" &&
        transactionCategories.some((category) => category === value.category)
    );
}

export function isSpendingAnalyticsResponse(
    value: unknown,
): value is SpendingAnalyticsResponse {
    return (
        isRecord(value) &&
        value.type === "SPENDING_ANALYTICS" &&
        isSpendingFilter(value.filter) &&
        isRecord(value.dateRange) &&
        isDateString(value.dateRange.startDate) &&
        isDateString(value.dateRange.endDate) &&
        (value.groupingInterval === "DAY" ||
            value.groupingInterval === "WEEK" ||
            value.groupingInterval === "MONTH" ||
            value.groupingInterval === "YEAR") &&
        (value.chartType === "LINE" || value.chartType === "BAR") &&
        Array.isArray(value.timeBuckets) &&
        value.timeBuckets.every(isTimeBucket)
    );
}
