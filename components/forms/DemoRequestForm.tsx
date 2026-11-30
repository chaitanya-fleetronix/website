"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox, CheckboxGroup, InputField, SelectField, TextareaField } from "@/components/ui/fields";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { Spinner } from "@/components/ui/states";
import { useToast } from "@/components/ui/Toast";
import { useFormSubmission } from "@/hooks/useFormSubmission";
import { demoFeatureOptions, demoForm, industryOptions, timeWindowOptions, timeZoneOptions } from "@/data/forms";
import { previewNotice } from "@/data/site";
import { isPreviewMode, submissionService } from "@/lib/services/submissions";
import { todayISO } from "@/lib/utils";
import { emptyDemoRequest, validateDemoRequest } from "@/lib/validation/demo";
import type { DemoRequestPayload } from "@/types";
import { PrivacyDisclosure } from "./PrivacyDisclosure";

export function DemoRequestForm() {
  const [values, setValues] = useState<DemoRequestPayload>(emptyDemoRequest);
  const { notify } = useToast();
  const minDate = useMemo(() => todayISO(), []);
  const { status, errors, formError, result, run, reset, clearFieldError, isSubmitting } =
    useFormSubmission<DemoRequestPayload>({
      validate: validateDemoRequest,
      submit: submissionService.submitDemoRequest,
    });

  const update = useCallback(
    <K extends keyof DemoRequestPayload>(field: K, value: DemoRequestPayload[K]) => {
      setValues((v) => ({ ...v, [field]: value }));
      clearFieldError(field);
    },
    [clearFieldError],
  );

  const hasTimePreference = Boolean(values.preferredDate || values.preferredTimeWindow);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await run(values);
    if (ok) {
      notify({ tone: "success", title: "Demo request received", description: demoForm.successMessage });
      setValues(emptyDemoRequest);
    }
  }

  if (status === "success" && result) {
    return (
      <StatusMessage status="success" title="Demo request received" live="polite">
        <p>{demoForm.successMessage}</p>
        <p className="mt-2 text-fg-muted">
          Reference {result.reference}
          {result.mode === "mock" ? " · Preview only: no meeting has been booked and nothing was sent." : ""}
        </p>
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={reset}>
            Request another demo
          </Button>
        </div>
      </StatusMessage>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="demo-form-note" className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Full name"
          name="fullName"
          autoComplete="name"
          required
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          error={errors.fullName}
          placeholder="Enter your full name"
        />
        <InputField
          label="Company name"
          name="companyName"
          autoComplete="organization"
          required
          value={values.companyName}
          onChange={(e) => update("companyName", e.target.value)}
          error={errors.companyName}
          placeholder="Enter your company name"
        />
        <InputField
          label="Work email"
          name="workEmail"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          value={values.workEmail}
          onChange={(e) => update("workEmail", e.target.value)}
          error={errors.workEmail}
          placeholder="you@company.com"
        />
        <SelectField
          label="Industry"
          name="industry"
          required
          options={industryOptions}
          placeholder="Select your industry"
          value={values.industry}
          onChange={(e) => update("industry", e.target.value)}
          error={errors.industry}
        />
      </div>

      <TextareaField
        label="Main operational challenge"
        name="challenge"
        required
        rows={3}
        value={values.challenge}
        onChange={(e) => update("challenge", e.target.value)}
        error={errors.challenge}
        placeholder="For example: coal from port to plant with market vehicles; halts and shortages on arrival."
      />

      <CheckboxGroup
        legend="Features of interest"
        name="features"
        required
        options={demoFeatureOptions}
        values={values.features}
        onChange={(next) => update("features", next)}
        error={errors.features}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <InputField
          label="Approximate fleet size / monthly trips"
          name="fleetSize"
          value={values.fleetSize}
          onChange={(e) => update("fleetSize", e.target.value)}
          error={errors.fleetSize}
          placeholder="e.g. 50 vehicles / 1,000 trips"
        />
        <InputField
          label="Preferred demo date"
          name="preferredDate"
          type="date"
          min={minDate}
          value={values.preferredDate}
          onChange={(e) => update("preferredDate", e.target.value)}
          error={errors.preferredDate}
          hint="Today or later. We will confirm availability."
        />
        <SelectField
          label="Preferred time window"
          name="preferredTimeWindow"
          options={timeWindowOptions}
          placeholder="Select a window"
          value={values.preferredTimeWindow}
          onChange={(e) => update("preferredTimeWindow", e.target.value)}
          error={errors.preferredTimeWindow}
        />
        <SelectField
          label="Time zone"
          name="timeZone"
          required={hasTimePreference}
          optionalLabel={false}
          options={timeZoneOptions}
          placeholder="Select your time zone"
          value={values.timeZone}
          onChange={(e) => update("timeZone", e.target.value)}
          error={errors.timeZone}
          hint={hasTimePreference ? "Required because you entered a time preference." : "Required when a time preference is entered."}
        />
      </div>

      <TextareaField
        label="Additional notes"
        name="notes"
        rows={3}
        value={values.notes}
        onChange={(e) => update("notes", e.target.value)}
        error={errors.notes}
        placeholder="Anything else you would like us to cover."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <Checkbox
          name="consent"
          required
          label="I agree to be contacted about this demo."
          checked={values.consent}
          onChange={(e) => update("consent", e.target.checked)}
          error={errors.consent}
          describedById="demo-schedule-note"
        />
        <p id="demo-schedule-note" className="shrink-0 text-xs text-fg-muted sm:text-right">
          {demoForm.scheduleNote}
        </p>
      </div>

      {formError ? (
        <StatusMessage status="error" title="We could not submit your request" live="assertive">
          {formError}
        </StatusMessage>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Spinner label="Submitting" /> Sending request…
          </>
        ) : (
          demoForm.submitLabel
        )}
      </Button>

      <div id="demo-form-note" className="flex flex-col items-center gap-2 text-center text-xs text-fg-muted sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <PrivacyDisclosure className="shrink-0 whitespace-nowrap" />
        {isPreviewMode ? <span>{previewNotice}</span> : null}
      </div>
    </form>
  );
}
