import { TbDeviceUnknown } from "react-icons/tb";
import { BsBank2 } from "react-icons/bs";
import { FaMobileScreen } from "react-icons/fa6";
import { CircleAlert, Utensils } from "lucide-react";
import {
    IconShoppingCart,
    IconCar,
    IconBulb,
    IconSoup,
    IconFirstAidKit,
    IconBook,
} from "@tabler/icons-react";

export const getCategoryIcon = (category: string) => {
    const categoryIcons: Record<string, React.ReactNode> = {
        groceries: <IconShoppingCart className="size-4" />,
        food: <Utensils className="size-4" />,
        transport: <IconCar className="size-4" />,
        utilities: <IconBulb className="size-4" />,
        entertainment: <IconSoup className="size-4" />,
        shopping: <IconShoppingCart className="size-4" />,
        health_and_wellness: <IconFirstAidKit className="size-4" />,
        education: <IconBook className="size-4" />,
        unknown: <TbDeviceUnknown className="size-4" />,
        financial_services: <BsBank2 className="size-4" />,
        insurance: <BsBank2 className="size-4" />,
        telecom: <FaMobileScreen className="size-4" />,
    };

    return (
        categoryIcons[category.toLowerCase()] || (
            <CircleAlert className="size-4" />
        )
    );
};
