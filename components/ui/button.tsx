import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean; variant?: "primary" | "ghost" | "danger" };
export function Button({ className, asChild, variant = "primary", ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn("inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-black uppercase tracking-widest transition disabled:opacity-50", variant === "primary" && "bg-taxi text-black shadow-glow hover:bg-amberglow", variant === "ghost" && "border border-line bg-white/5 text-white hover:border-cyanx/70", variant === "danger" && "bg-red-500/90 text-white hover:bg-red-400", className)} {...props} />;
}
