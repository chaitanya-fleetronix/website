"use client";

import { useCallback, useRef, useState } from "react";
import type { FieldErrors, SubmissionResult } from "@/types";

export type SubmissionStatus = "idle" | "submitting" | "success" | "error";

interface UseFormSubmissionOptions<T> {
  validate: (values: T) => FieldErrors<T>;
  submit: (values: T) => Promise<SubmissionResult>;
}

/**
 * Shared submission lifecycle for both forms: client validation, a single
 * in-flight request at a time, field-level errors returned by the server,
 * and preserved values on failure.
 */
export function useFormSubmission<T extends object>({ validate, submit }: UseFormSubmissionOptions<T>) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [result, setResult] = useState<Extract<SubmissionResult, { ok: true }> | null>(null);
  const inFlight = useRef(false);

  const clearFieldError = useCallback((field: keyof T) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const run = useCallback(
    async (values: T): Promise<boolean> => {
      if (inFlight.current) return false;

      const clientErrors = validate(values);
      setErrors(clientErrors);
      setFormError(null);
      if (Object.keys(clientErrors).length > 0) {
        setStatus("error");
        return false;
      }

      inFlight.current = true;
      setStatus("submitting");
      try {
        const response = await submit(values);
        if (response.ok) {
          setResult(response);
          setStatus("success");
          return true;
        }
        setFormError(response.error);
        if (response.fieldErrors) setErrors(response.fieldErrors as FieldErrors<T>);
        setStatus("error");
        return false;
      } catch (err) {
        setFormError(err instanceof Error ? err.message : "Something went wrong while sending your request.");
        setStatus("error");
        return false;
      } finally {
        inFlight.current = false;
      }
    },
    [submit, validate],
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setErrors({});
    setFormError(null);
    setResult(null);
  }, []);

  return { status, errors, formError, result, run, reset, clearFieldError, isSubmitting: status === "submitting" };
}
