import type { FilterConfigurations } from "../types/filter-types";
import sbi from "@/assets/sbi-logo.png";
import defaultBank from "@/assets/bank.png";

export const transformConfigurations = (configurations: FilterConfigurations) =>
    Object.entries(configurations).reduce(
        (acc, [key, value]) => {
            const newKey = key
                .split(" ")
                .map((word, index) => {
                    if (index === 0) {
                        return word.toLowerCase();
                    }
                    return word;
                })
                .join("");
            acc[newKey] = value;
            return acc;
        },
        {} as Record<
            string,
            (typeof configurations)[keyof typeof configurations]
        >,
    );

export const checkTwoFaVerified = (
    userLastTimeSignedIn: Date,
    userLastTwoFaVerified: string,
    isTwoFaEnabled: boolean,
) => {
    const isNewLoggedIn =
        new Date(userLastTimeSignedIn).getTime() >
        new Date(userLastTwoFaVerified).getTime();
    return isTwoFaEnabled && !isNewLoggedIn;
};

export const formatCurrency = (value: string | number) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
    }).format(num);
};

export const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
};

export const capitalizeSentence = (sentence: string) => {
    // split the sentence by '_' , capitalize the first chracter and rest is lower for a word
    const firstTransformation = sentence
        .split("_")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    // split the sentence by ' ', capitalize the first charcter and rest is lower for a word
    const secondTransformation = firstTransformation
        .split(" ")
        .map((word) => word.charAt(0) + word.slice(1))
        .join(" ");

    return secondTransformation;
};

export const getBankImage = (bankName: string) => {
    if (bankName === "state bank of india") return sbi;
    return defaultBank;
};
