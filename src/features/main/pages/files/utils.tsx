import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

export const getStatusBadge = (status: string) => {
    switch (status) {
        case "completed":
            return (
                <Badge className="bg-green-500 hover:bg-green-600 text-white">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Completed
                </Badge>
            );
        case "processing":
            return (
                <Badge variant="secondary">
                    <Clock className="h-3 w-3 mr-1" />
                    Processing
                </Badge>
            );
        case "failed":
            return (
                <Badge variant="destructive">
                    <XCircle className="h-3 w-3 mr-1" />
                    Failed
                </Badge>
            );
        default:
            return null;
    }
};
