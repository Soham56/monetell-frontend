"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Field, FieldLabel } from "@/components/ui/field";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { addDays, format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { type DateRange } from "react-day-picker";
import { useHomeContext } from "@/features/main/context/main";

export function DatePickerWithRange() {
    const { configurations, setConfigurations } = useHomeContext();
    const [date, setDate] = React.useState<DateRange | undefined>({
        from:
            configurations?.date?.from ||
            new Date(new Date().getFullYear(), 0, 20),
        to:
            configurations?.date?.to ||
            addDays(new Date(new Date().getFullYear(), 0, 20), 20),
    });

    function handleDateChange(selectedDate: DateRange | undefined) {
        setDate(selectedDate);
        setConfigurations((prev: any) => ({
            ...prev,
            date: {
                from: selectedDate?.from,
                to: selectedDate?.to,
            },
        }));
    }

    return (
        <Field className="w-60">
            <FieldLabel htmlFor="date-picker-range">
                Set Transaction Date Range
            </FieldLabel>
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="date-picker-range"
                        className="justify-start px-2.5 font-normal"
                    >
                        <CalendarIcon />
                        {date?.from ? (
                            date.to ? (
                                <>
                                    {format(date.from, "LLL dd, y")} -{" "}
                                    {format(date.to, "LLL dd, y")}
                                </>
                            ) : (
                                format(date.from, "LLL dd, y")
                            )
                        ) : (
                            <span>Pick a date</span>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="range"
                        defaultMonth={date?.from}
                        selected={date}
                        onSelect={handleDateChange}
                        numberOfMonths={2}
                    />
                </PopoverContent>
            </Popover>
        </Field>
    );
}
