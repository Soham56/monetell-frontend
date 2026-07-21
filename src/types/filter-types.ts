export type FilterConfigurations = {
    date?: {
        from: Date;
        to: Date;
    };
    [TRANSACTION_TYPE]?: "credit" | "debit" | "all";
    amount?: {
        min: number;
        max: number;
    };
    categories?: string[];
    [SEARCH_TYPES.TRANSACTION_DETAILS]?: string;
    [SEARCH_TYPES.MERCHANT_NAME]?: string;
    [SEARCH_TYPES.PAYMENT_METHOD]?: string;
    pageNo?: number;
    pageSize?: number;
};

export type ValueOfSearchTypes =
    (typeof SEARCH_TYPES)[keyof typeof SEARCH_TYPES];

export const SEARCH_TYPES = {
    TRANSACTION_DETAILS: "Transaction Details",
    MERCHANT_NAME: "Merchant Name",
    PAYMENT_METHOD: "Payment Method",
} as const;

export const TRANSACTION_TYPE = "Transaction Type";
