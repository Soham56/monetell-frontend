import type z from "zod";
import type { file } from "./columns";

export const data: z.infer<typeof file>[] = [
    {
        original_name: "AccountStatement_29032026_165539.pdf",
        file_size: 82133,
        content_type: "application/pdf",
        s3_url: "C:\\Users\\HP\\OneDrive\\Desktop\\Projects\\monetell-python\\lambdas\\pdf_analyser\\pdfs\\accountstatement_29032026_165539_86b24ea73d2e03ed.pdf",
        created_at: "2026-03-29T11:59:35.714Z",
        status: "completed",
        bank_accounts: {
            masked_account_number: "XXXXXXX3929",
            bank_name: "state bank of india",
        },
    },
    {
        original_name: "AccountStatement_14032026_123155.pdf",
        file_size: 54997,
        content_type: "application/pdf",
        s3_url: "C:\\Users\\HP\\OneDrive\\Desktop\\Projects\\monetell-python\\lambdas\\pdf_analyser\\pdfs\\accountstatement_14032026_123155_0a52741dc47ce92c.pdf",
        created_at: "2026-03-14T07:06:59.520Z",
        status: "completed",
        bank_accounts: {
            masked_account_number: "XXXXXXX3929",
            bank_name: "state bank of india",
        },
    },
    {
        original_name: "AccountStatement_14032026_123155.pdf",
        file_size: 54997,
        content_type: "application/pdf",
        s3_url: "C:\\Users\\HP\\OneDrive\\Desktop\\Projects\\monetell-python\\lambdas\\pdf_analyser\\pdfs\\accountstatement_14032026_123155_2fdd2b25337b6f3e.pdf",
        created_at: "2026-03-14T07:06:46.062Z",
        status: "completed",
        bank_accounts: {
            masked_account_number: "XXXXXXX3929",
            bank_name: "state bank of india",
        },
    },
    {
        original_name: "AccountStatement_04032026_111042.pdf",
        file_size: 79114,
        content_type: "application/pdf",
        s3_url: "C:\\Users\\HP\\OneDrive\\Desktop\\Projects\\monetell-python\\lambdas\\pdf_analyser\\pdfs\\accountstatement_04032026_111042_a60af12e8effcb73.pdf",
        created_at: "2026-03-04T09:38:51.579Z",
        status: "completed",
        bank_accounts: {
            masked_account_number: "XXXXXXX3929",
            bank_name: "state bank of india",
        },
    },
    {
        original_name: "marksheet.pdf",
        file_size: 384377,
        content_type: "application/pdf",
        s3_url: "C:\\Users\\HP\\OneDrive\\Desktop\\Projects\\monetell-python\\lambdas\\pdf_analyser\\pdfs\\marksheet_a2548fd1bcc13729.pdf",
        created_at: "2026-02-25T04:18:56.682Z",
        status: "completed",
        bank_accounts: {
            masked_account_number: "XXXXXXX3929",
            bank_name: "state bank of india",
        },
    },
];
