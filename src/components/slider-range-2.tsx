"use client";

import { useState } from "react";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useHomeContext } from "@/features/main/context/main";

const AmountSelector = () => {
    const { configurations, setConfigurations } = useHomeContext();
    const [value, setValue] = useState([
        configurations?.amount?.min || 200,
        configurations?.amount?.max || 800,
    ]);

    function handleValueChange(newValue: number[]) {
        setValue(newValue);
        setConfigurations((prev: any) => ({
            ...prev,
            amount: {
                min: value[0],
                max: value[1],
            },
        }));
    }

    return (
        <div className="flex w-full max-w-md flex-col gap-4">
            <Label htmlFor="slider">Set Transaction Amount Range</Label>
            <Slider
                id="slider"
                max={100000}
                min={0}
                onValueChange={handleValueChange}
                value={value}
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>₹ {value[0]}</span>
                <span>₹ {value[1]}</span>
            </div>
        </div>
    );
};

export default AmountSelector;
