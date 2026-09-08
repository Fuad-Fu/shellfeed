import type { HTMLAttributes } from "react";

import { cn } from "../../lib/utils";

type ContainerProps = HTMLAttributes<HTMLDivElement>;

export function Container({
    className,
    children,
    ...props
}: ContainerProps) {
    return (
        <div
            className={cn(
                "w-full mx-auto max-w-300 2xl:max-w-360 px-4 sm:px-10",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}