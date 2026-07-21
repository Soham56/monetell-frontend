import { z } from "zod";

export const responseSchema = z.object({
    id: z.number(),
    transaction_date: z.string(),
    transaction_type: z.string(),
    amount: z.number(),
    description: z.string(),
    payment_method: z.string(),
    currency: z.string(),
    merchant_master: z.object({
        category: z.string(),
        normalized_name: z.string(),
    }),
});
