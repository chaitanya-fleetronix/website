"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import type { SelectOption } from "@/types";

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const control =
  "w-full rounded-md border bg-bg px-3.5 text-[0.9375rem] text-fg placeholder:text-fg-muted transition-[border-color,box-shadow] duration-(--duration-fast) ease-(--ease-out-soft) focus:outline-none focus-visible:outline-none focus:border-rose focus:ring-2 focus:ring-rose/35 disabled:bg-disabled disabled:text-fg-muted";

function borderFor(error?: string) {
  return error ? "border-brand" : "border-line-input";
}

interface LabelProps {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
  optionalLabel?: boolean;
}

export function Label({ htmlFor, children, required, optionalLabel = true }: LabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-fg">
      {children}
      {required ? (
        <span className="ml-1 text-rose" aria-hidden>
          *
        </span>
      ) : optionalLabel ? (
        <span className="ml-1.5 font-normal text-fg-muted">(optional)</span>
      ) : null}
      {required ? <span className="sr-only"> (required)</span> : null}
    </label>
  );
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-rose">
      <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function FieldHint({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-fg-muted">
      {children}
    </p>
  );
}

function describedBy(ids: Array<string | false | undefined>) {
  const list = ids.filter(Boolean);
  return list.length ? list.join(" ") : undefined;
}

/* ------------------------------------------------------------------ */
/* Input                                                               */
/* ------------------------------------------------------------------ */

interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  className?: string;
}

export function InputField({ label, name, error, hint, required, className, ...rest }: InputFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        name={name}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy([error && errorId, hint && hintId])}
        className={cn(control, "h-11", borderFor(error))}
        {...rest}
      />
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Textarea                                                            */
/* ------------------------------------------------------------------ */

interface TextareaFieldProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "className"> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  className?: string;
}

export function TextareaField({ label, name, error, hint, required, className, rows = 4, ...rest }: TextareaFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className={className}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy([error && errorId, hint && hintId])}
        className={cn(control, "min-h-24 resize-y py-2.5", borderFor(error))}
        {...rest}
      />
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Select                                                              */
/* ------------------------------------------------------------------ */

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "className"> {
  label: string;
  name: string;
  options: SelectOption[];
  placeholder?: string;
  optionalLabel?: boolean;
  error?: string;
  hint?: string;
  className?: string;
}

export function SelectField({
  label,
  name,
  options,
  placeholder = "Select an option",
  optionalLabel = true,
  error,
  hint,
  required,
  className,
  ...rest
}: SelectFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className={className}>
      <Label htmlFor={id} required={required} optionalLabel={optionalLabel}>
        {label}
      </Label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy([error && errorId, hint && hintId])}
          className={cn(control, "h-11 appearance-none pr-10 [&>option]:bg-elevated", borderFor(error))}
          {...rest}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-muted"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Checkbox                                                            */
/* ------------------------------------------------------------------ */

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type" | "className"> {
  label: ReactNode;
  name: string;
  error?: string;
  className?: string;
  describedById?: string;
}

export function Checkbox({ label, name, error, required, className, describedById, ...rest }: CheckboxProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm text-fg">
        <span className="relative mt-0.5 inline-flex size-5 shrink-0">
          <input
            id={id}
            name={name}
            type="checkbox"
            required={required}
            aria-required={required || undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy([error && errorId, describedById])}
            className={cn(
              "peer size-5 cursor-pointer appearance-none rounded-xs border bg-bg transition-colors duration-(--duration-fast) checked:border-brand checked:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50",
              error ? "border-brand" : "border-line-input",
            )}
            {...rest}
          />
          <svg
            aria-hidden
            viewBox="0 0 20 20"
            className="pointer-events-none absolute inset-0 m-auto size-3.5 text-fg opacity-0 transition-opacity peer-checked:opacity-100"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span>
          {label}
          {required ? <span className="sr-only"> (required)</span> : null}
        </span>
      </label>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Checkbox group                                                      */
/* ------------------------------------------------------------------ */

interface CheckboxGroupProps {
  legend: string;
  name: string;
  options: SelectOption[];
  values: string[];
  onChange: (values: string[]) => void;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
}

export function CheckboxGroup({ legend, name, options, values, onChange, required, error, hint, className }: CheckboxGroupProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  function toggle(value: string) {
    onChange(values.includes(value) ? values.filter((v) => v !== value) : [...values, value]);
  }

  return (
    <fieldset
      className={className}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy([error && errorId, hint && hintId])}
    >
      <legend className="mb-2 block text-sm font-medium text-fg">
        {legend}
        {required ? (
          <>
            <span className="ml-1 text-rose" aria-hidden>
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : (
          <span className="ml-1.5 font-normal text-fg-muted">(optional)</span>
        )}
      </legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((o) => {
          const checked = values.includes(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-md border px-3.5 py-2.5 text-sm transition-colors duration-(--duration-fast)",
                checked ? "border-brand/70 bg-brand-deep/30 text-fg" : "border-line bg-bg text-fg-2 hover:border-line-input",
              )}
            >
              <span className="relative inline-flex size-5 shrink-0">
                <input
                  type="checkbox"
                  name={name}
                  value={o.value}
                  checked={checked}
                  onChange={() => toggle(o.value)}
                  className="peer size-5 cursor-pointer appearance-none rounded-xs border border-line-input bg-bg transition-colors checked:border-brand checked:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/50"
                />
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  className="pointer-events-none absolute inset-0 m-auto size-3.5 text-fg opacity-0 transition-opacity peer-checked:opacity-100"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                >
                  <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {o.label}
            </label>
          );
        })}
      </div>
      <FieldHint id={hintId}>{hint}</FieldHint>
      <FieldError id={errorId}>{error}</FieldError>
    </fieldset>
  );
}
