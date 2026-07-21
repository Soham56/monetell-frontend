"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import uploadFeatureImage from "@/assets/upload.png";
import aiFeatureImage from "@/assets/feature-ai.png";
import insightsFeatureImage from "@/assets/feature-insights.png";
import smartFeatureImage from "@/assets/feature-smart.png";
import privateFeatureImage from "@/assets/feature-private.png";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "../../../components/ui/badge";

interface FeatureItem {
    id: number;
    title: string;
    image: string;
    description: string;
}

interface Feature197Props {
    label?: string;
    title?: string;
    features?: FeatureItem[];
    className?: string;
}

const Feature197 = ({
    label = "Features",
    title = "Everything you need to understand your spending",

    features = [
        {
            id: 1,
            title: "One-Tap Statement Analysis",
            image: uploadFeatureImage,
            description:
                "Upload your bank statement in PDF format and get an instant breakdown of your transactions. No manual categorization or spreadsheet work required.",
        },
        {
            id: 2,
            title: "AI-Powered Merchant Detection",
            image: aiFeatureImage,
            description:
                "Automatically identifies merchants, payment methods, and spending categories using AI-powered transaction parsing for accurate financial insights.",
        },
        {
            id: 3,
            title: "Interactive Spending Insights",
            image: insightsFeatureImage,
            description:
                "Visualize your expenses with intuitive charts, category-wise analysis, monthly trends, and detailed spending summaries to understand where your money goes.",
        },
        {
            id: 4,
            title: "Smart Expense Recommendations",
            image: smartFeatureImage,
            description:
                "Discover unnecessary expenses, recurring subscriptions, and personalized suggestions to help you save more and build healthier financial habits.",
        },
        {
            id: 5,
            title: "Private & Secure",
            image: privateFeatureImage,
            description:
                "Your financial data is encrypted and processed securely. We prioritize your privacy so you stay in complete control of your banking information.",
        },
    ],
    className,
}: Feature197Props) => {
    const [activeTabId, setActiveTabId] = useState<number | null>(1);
    const [activeImage, setActiveImage] = useState(features[0].image);

    return (
        <section className={cn("", className)}>
            <div className="container mx-auto">
                <div className="mb-12 flex max-w-3xl flex-col gap-4">
                    <Badge variant="secondary">{label}</Badge>
                    <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">
                        {title}
                    </h2>
                </div>
                <div className="mb-12 flex w-full items-start justify-between gap-12">
                    <div className="relative m-auto hidden w-1/2 overflow-hidden rounded-xl bg-muted md:block">
                        <img
                            src={activeImage}
                            alt="Feature preview"
                            className="w-full aspect-4/3 rounded-md object-cover"
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <Accordion
                            type="single"
                            className="w-full"
                            defaultValue="item-1"
                        >
                            {features.map((tab) => (
                                <AccordionItem
                                    key={tab.id}
                                    value={`item-${tab.id}`}
                                    className="transition-opacity hover:opacity-80"
                                >
                                    <AccordionTrigger
                                        onClick={() => {
                                            setActiveImage(tab.image);
                                            setActiveTabId(tab.id);
                                        }}
                                        className="cursor-pointer py-5 no-underline! transition"
                                    >
                                        <h4
                                            className={`text-xl font-semibold ${tab.id === activeTabId ? "text-foreground" : "text-muted-foreground"}`}
                                        >
                                            {tab.title}
                                        </h4>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-base text-muted-foreground">
                                            {tab.description}
                                        </p>
                                        <div className="mt-4 md:hidden">
                                            <img
                                                src={tab.image}
                                                alt={tab.title}
                                                className="h-full max-h-80 w-full rounded-md object-cover"
                                            />
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { Feature197 };
