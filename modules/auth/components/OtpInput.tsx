"use client";

import type { Ref } from "react";
import { cn } from "@/lib/cn";

export const OTP_LENGTH = 6;

/**
 * The sign-in code as six boxes. The boxes are only drawn: one real, see-through
 * input lies over them, so pasting, the phone's code autofill, backspace and
 * screen readers all work as in a normal field.
 */
export function OtpInput({
  value,
  onChange,
  invalid = false,
  readOnly = false,
  ref,
  ...input
}: {
  value: string;
  onChange?: (code: string) => void;
  invalid?: boolean;
  readOnly?: boolean;
  ref?: Ref<HTMLInputElement>;
  id?: string;
  autoFocus?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
}) {
  const active = Math.min(value.length, OTP_LENGTH - 1);
  return (
    <div className="group relative">
      <div aria-hidden lang="en" className="grid grid-cols-6 gap-1.5 sm:gap-2.5">
        {Array.from({ length: OTP_LENGTH }, (_, i) => (
          <div
            key={i}
            className={cn(
              "glass-field flex aspect-square items-center justify-center rounded-card border-[1.5px] text-2xl font-bold text-charcoal",
              "transition-[border-color,box-shadow] duration-150",
              invalid ? "border-alert" : value[i] ? "border-maroon" : "border-line-strong",
              i === active && "group-focus-within:border-maroon group-focus-within:ring-3! group-focus-within:ring-gold/40",
            )}
          >
            {value[i] ?? (i === active && (
              <span className="hidden h-6 w-0.5 animate-pulse rounded-full bg-maroon group-focus-within:block motion-reduce:animate-none" />
            ))}
          </div>
        ))}
      </div>
      <input
        {...input}
        ref={ref}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="one-time-code"
        aria-invalid={invalid}
        readOnly={readOnly}
        value={value}
        // No maxLength: it would cut a pasted "482 913" before the space is removed.
        onChange={(e) => onChange?.(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))}
        // The caret is hidden, so keep it after the last digit wherever the field is tapped.
        onSelect={(e) => {
          const el = e.currentTarget;
          const end = el.value.length;
          if (el.selectionStart === el.selectionEnd && el.selectionEnd !== end) el.setSelectionRange(end, end);
        }}
        className="absolute inset-0 size-full cursor-text text-base opacity-0"
      />
    </div>
  );
}
