import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  src?: string | null;
  size?: "sm" | "md" | "lg";
  tone?: "dark" | "light";
  className?: string;
};

const sizeClasses: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "text-lg sm:text-xl",
  md: "text-xl sm:text-2xl",
  lg: "text-2xl sm:text-3xl",
};

export function Logo({ src, size = "md", tone = "dark", className }: LogoProps) {
  if (src) {
    return (
      <Image
        src={src}
        alt="Stüdyo Zorbey"
        width={200}
        height={60}
        unoptimized
        className={cn(
          "max-w-[38vw] object-contain object-left",
          size === "sm" ? "h-10 w-32" : "h-14 w-40",
          tone === "light" && "drop-shadow-[0_0_3px_rgba(255,255,255,0.7)]",
          className,
        )}
      />
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 font-display leading-none tracking-[0.04em]",
        sizeClasses[size],
        tone === "dark" ? "text-foreground" : "text-white",
        className,
      )}
    >
      Stüdyo
      <span className="text-accent italic">Zorbey</span>
    </span>
  );
}
