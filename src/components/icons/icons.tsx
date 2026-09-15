import { forwardRef, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
    size?: number | string;
    strokeWidth?: number | string;
}

export const AccessBadgeIcon = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 24, strokeWidth = 2, className, ...props }, ref) => {
        return (
            <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={className}
                {...props}
            >
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <circle cx="9" cy="11" r="2" />
                <path d="M 6 16 Q 9 14 12 16" />
                <path d="M 15 10 L 19 10" />
                <path d="M 15 13 L 19 13" />
            </svg>
        );
    }
);

AccessBadgeIcon.displayName = "AccessBadgeIcon";


export const HoloBadgeIcon = forwardRef<SVGSVGElement, IconProps>(
    ({ size = 24, strokeWidth = 2, className, ...props }, ref) => {
        return (
            <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={className}
                {...props}
            >
                <path d="M 12 3 L 19 7 L 19 15 L 12 19 L 5 15 L 5 7 Z" />
                <circle cx="12" cy="11" r="2" />
                <path d="M 9 15 L 15 15" />
            </svg>
        );
    }
);

HoloBadgeIcon.displayName = "HoloBadgeIcon";