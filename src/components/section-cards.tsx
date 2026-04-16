import { type ReactElement } from "react";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/utils";

export function SectionCards({
    isLoading,
    cardDetails,
}: {
    isLoading: boolean;
    cardDetails: Array<{
        cardDescription: ReactElement | string;
        cardTitle: ReactElement | string | number;
        cardAction: ReactElement | string;
        cardFooter: ReactElement | string;
    }>;
}) {
    return (
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            {cardDetails.map((card) => {
                const { cardDescription, cardTitle, cardAction, cardFooter } =
                    card;
                return (
                    <Card className="@container/card">
                        <CardHeader>
                            <CardDescription>{cardDescription}</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {isLoading ? (
                                    <Skeleton className="h-8 w-32 rounded" />
                                ) : (
                                    cardTitle
                                )}
                            </CardTitle>
                            <CardAction>{cardAction}</CardAction>
                        </CardHeader>
                        <CardFooter className="flex-col items-start gap-1.5 text-sm">
                            {cardFooter}
                        </CardFooter>
                    </Card>
                );
            })}
        </div>
    );
}
