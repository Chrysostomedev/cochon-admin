"use client";

/**
 * components/ui/form.tsx
 * Stub léger — remplace l'implémentation react-hook-form.
 * Les formulaires de ce projet utilisent des inputs natifs React.
 */

import * as React from "react";
import { Label } from "@/components/ui/label";

// ── Form ──────────────────────────────────────────────────────────────────────
export function Form({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props}>{children}</div>;
}

// ── FormField ─────────────────────────────────────────────────────────────────
export function FormField({ render, ...props }: { render: (p: { field: any }) => React.ReactNode; [k: string]: any }) {
  return <>{render({ field: {} })}</>;
}

// ── FormItem ──────────────────────────────────────────────────────────────────
const FormItemContext = React.createContext<{ id: string }>({ id: "" });

export const FormItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className = "", ...props }, ref) => {
    const id = React.useId();
    return (
      <FormItemContext.Provider value={{ id }}>
        <div ref={ref} className={["space-y-1.5", className].filter(Boolean).join(" ")} {...props} />
      </FormItemContext.Provider>
    );
  }
);
FormItem.displayName = "FormItem";

// ── FormLabel ─────────────────────────────────────────────────────────────────
export const FormLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className = "", ...props }, ref) => {
  const { id } = React.useContext(FormItemContext);
  return <Label ref={ref} htmlFor={id} className={className} {...props} />;
});
FormLabel.displayName = "FormLabel";

// ── FormControl ───────────────────────────────────────────────────────────────
export const FormControl = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => {
    const { id } = React.useContext(FormItemContext);
    return <div ref={ref} id={id} {...props} />;
  }
);
FormControl.displayName = "FormControl";

// ── FormDescription ───────────────────────────────────────────────────────────
export const FormDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className = "", ...props }, ref) => (
    <p ref={ref} className={["text-xs text-gray-500", className].filter(Boolean).join(" ")} {...props} />
  )
);
FormDescription.displayName = "FormDescription";

// ── FormMessage ───────────────────────────────────────────────────────────────
export const FormMessage = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className = "", children, ...props }, ref) => {
    if (!children) return null;
    return (
      <p ref={ref} className={["text-xs font-medium text-red-500", className].filter(Boolean).join(" ")} {...props}>
        {children}
      </p>
    );
  }
);
FormMessage.displayName = "FormMessage";
