"use client";

import { memo } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface RippleSpinnerProps extends HTMLMotionProps<"div"> {
    size?: "sm" | "md" | "lg";
}

const sizeConfig = {
    sm: {
        container: "size-6",
        borderWidth: "border",
    },
    md: {
        container: "size-12",
        borderWidth: "border-2",
    },
    lg: {
        container: "size-32",
        borderWidth: "border-4",
    },
} as const;

const RippleSpinner = memo(
    ({ size = "lg", className, ...props }: RippleSpinnerProps) => {
        const config =
            sizeConfig[size as keyof typeof sizeConfig] || sizeConfig.md;

        return (
            <div className="fixed inset-0 flex items-center justify-center">
                <motion.div
                    className={cn(
                        "relative flex items-center justify-center text-foreground",
                        config.container,
                        className,
                    )}
                    {...props}
                >
                    {[0, 1, 2].map((index) => (
                        <motion.div
                            key={index}
                            className={cn(
                                "absolute inset-0 rounded-full border-current bg-current/3 opacity-0",
                                config.borderWidth,
                            )}
                            initial={{ scale: 0.1, opacity: 0 }}
                            animate={{
                                scale: 1,
                                opacity: [0, 0.8, 0],
                            }}
                            transition={{
                                duration: 1.8,
                                repeat: Infinity,
                                delay: index * 0.6,
                                ease: "easeOut",
                            }}
                        />
                    ))}
                </motion.div>
            </div>
        );
    },
);

RippleSpinner.displayName = "RippleSpinner";

export default RippleSpinner;
