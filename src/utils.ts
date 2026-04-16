import type { FilterConfigurations } from "./types/filter-types";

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
