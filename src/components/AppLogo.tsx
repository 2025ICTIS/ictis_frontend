import { useId } from "react";

type AppLogoProps = {
    variant?: "icon" | "horizontal" | "stacked";
    size?: "sm" | "md" | "lg";
    theme?: "light" | "dark";
    className?: string;
};

const ICON_SIZES = {
    sm: "h-9 w-9",
    md: "h-12 w-12",
    lg: "h-20 w-20",
} as const;

const TITLE_SIZES = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
} as const;

const SUBTITLE_SIZES = {
    sm: "text-[11px]",
    md: "text-xs",
    lg: "text-sm",
} as const;

export function AppLogo({
    variant = "icon",
    size = "md",
    theme = "dark",
    className = "",
}: AppLogoProps) {
    const uid = useId().replace(/:/g, "");
    const bgId = `logo-bg-${uid}`;
    const starId = `logo-star-${uid}`;

    const isLightText = theme === "light";

    const mark = (
        <svg
            viewBox="0 0 128 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${ICON_SIZES[size]} shrink-0 drop-shadow-md`}
            role="img"
            aria-label="충남 탐험가 로고"
        >
            <defs>
                <linearGradient id={bgId} x1="12" y1="8" x2="116" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0EA5E9" />
                    <stop offset="55%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
                <linearGradient id={starId} x1="52" y1="40" x2="76" y2="66" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE047" />
                    <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
            </defs>

            <rect x="6" y="6" width="116" height="116" rx="28" fill={`url(#${bgId})`} />
            <circle
                cx="64"
                cy="64"
                r="47"
                stroke="#FFFFFF"
                strokeOpacity="0.26"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
            />
            <circle cx="38" cy="30" r="24" fill="#FFFFFF" fillOpacity="0.08" />
            <path
                d="M64 23C46.3269 23 32 37.103 32 54.5C32 74.2 54.55 96.45 61.55 102.9C62.94 104.18 65.06 104.18 66.45 102.9C73.45 96.45 96 74.2 96 54.5C96 37.103 81.6731 23 64 23Z"
                fill="#FFFFFF"
            />
            <circle cx="64" cy="54" r="19" fill="#EFF6FF" />
            <path
                d="M64 38.5L67.85 50.15L79.5 54L67.85 57.85L64 69.5L60.15 57.85L48.5 54L60.15 50.15L64 38.5Z"
                fill={`url(#${starId})`}
            />
            <circle cx="64" cy="54" r="3" fill="#FFFFFF" />
            <path
                d="M95 28L96.6 32.4L101 34L96.6 35.6L95 40L93.4 35.6L89 34L93.4 32.4L95 28Z"
                fill="#FDE047"
            />
        </svg>
    );

    if (variant === "icon") {
        return <span className={`inline-flex items-center justify-center ${className}`}>{mark}</span>;
    }

    if (variant === "stacked") {
        return (
            <div className={`inline-flex flex-col items-center text-center ${className}`}>
                {mark}
                <span
                    className={`mt-3 font-extrabold tracking-tight ${TITLE_SIZES[size]} ${
                        isLightText ? "text-white" : "text-slate-900"
                    }`}
                >
                    충남 탐험가
                </span>
                <span
                    className={`mt-0.5 font-medium ${SUBTITLE_SIZES[size]} ${
                        isLightText ? "text-white/80" : "text-slate-500"
                    }`}
                >
                    CHUNGNAM EXPLORER
                </span>
            </div>
        );
    }

    return (
        <div className={`inline-flex items-center gap-2.5 ${className}`}>
            {mark}
            <div className="flex flex-col leading-tight text-left">
                <span
                    className={`font-extrabold tracking-tight ${TITLE_SIZES[size]} ${
                        isLightText ? "text-white" : "text-slate-900"
                    }`}
                >
                    충남 탐험가
                </span>
                <span
                    className={`font-medium tracking-wider ${SUBTITLE_SIZES[size]} ${
                        isLightText ? "text-white/75" : "text-slate-500"
                    }`}
                >
                    CHUNGNAM EXPLORER
                </span>
            </div>
        </div>
    );
}
