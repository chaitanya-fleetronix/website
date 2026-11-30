"use client";

import { useCallback, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox, InputField, SelectField, TextareaField } from "@/components/ui/fields";
import { StatusMessage } from "@/components/ui/StatusMessage";
import { Spinner } from "@/components/ui/states";
import { useToast } from "@/components/ui/Toast";
import { useFormSubmission } from "@/hooks/useFormSubmission";
import { areaOfInterestOptions, enquiryForm, industryOptions } from "@/data/forms";
import { previewNotice } from "@/data/site";
import { isPreviewMode, submissionService } from "@/lib/services/submissions";
import { emptyEnquiry, validateEnquiry } from "@/lib/validation/enquiry";
import type { EnquiryPayload } from "@/types";
import { PrivacyDisclosure } from "./PrivacyDisclosure";

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryPayload>(emptyEnquiry);
  const { notify } = useToast();
  const { status, errors, formError, result, run, reset, clearFieldError, isSubmitting } =
    useFormSubmission<EnquiryPayload>({
      validate: validateEnquiry,
      submit: submissionService.submitEnquiry,
    });

  const update = useCallback(
    <K extends keyof EnquiryPayload>(field: K, value: EnquiryPayload[K]) => {
      setValues((v) => ({ ...v, [field]: value }));
      clearFieldError(field);
    },
    [clearFieldError],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await run(values);
    if (ok) {
      notify({ tone: "success", title: "Enquiry submitted", description: enquiryForm.successMessage });
      setValues(emptyEnquiry);
    }
  }

  if (status === "success" && result) {
    return (
      <StatusMessage status="success" title="Enquiry received" live="polite">
        <p>{enquiryForm.successMessage}</p>
        <p className="mt-2 text-fg-muted">
          Reference {result.reference}
          {result.mode === "mock" ? " · Preview only: this enquiry was not delivered to Fleetronix." : ""}
        </p>
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={reset}>
            Send another enquiry
          </Button>
        </div>
      </StatusMessage>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="enquiry-form-note" className="flex flex-col gap-5">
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
          placeholder="name@company.com"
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
        <SelectField
          label="Area of interest"
          name="areaOfInterest"
          required
          options={areaOfInterestOptions}
          placeholder="Select an area"
          value={values.areaOfInterest}
          onChange={(e) => update("areaOfInterest", e.target.value)}
          error={errors.areaOfInterest}
        />
        <InputField
          label="City / state"
          name="cityState"
          autoComplete="address-level2"
          value={values.cityState}
          onChange={(e) => update("cityState", e.target.value)}
          error={errors.cityState}
          placeholder="Enter city or state"
        />
      </div>
      <InputField
        label="Approximate monthly trips"
        name="monthlyTrips"
        inputMode="numeric"
        value={values.monthlyTrips}
        onChange={(e) => update("monthlyTrips", e.target.value)}
        error={errors.monthlyTrips}
        placeholder="e.g. 100"
      />
      <TextareaField
        label="Requirement / message"
        name="message"
        required
        rows={5}
        value={values.message}
        onChange={(e) => update("message", e.target.value)}
        error={errors.message}
        placeholder="Tell us about your routes, materials, vehicle mix and what you would like to improve."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <Checkbox
          name="consent"
          required
          label="I agree to be contacted about this enquiry."
          checked={values.consent}
          onChange={(e) => update("consent", e.target.checked)}
          error={errors.consent}
          describedById="enquiry-privacy"
        />
        <PrivacyDisclosure className="shrink-0" />
      </div>

      {formError ? (
        <StatusMessage status="error" title="We could not submit your enquiry" live="assertive">
          {formError}
        </StatusMessage>
      ) : null}

      <Button type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Spinner label="Submitting" /> Submitting…
          </>
        ) : (
          enquiryForm.submitLabel
        )}
      </Button>

      <p id="enquiry-form-note" className="text-center text-xs text-fg-muted">
        <span id="enquiry-privacy">We use these details only to respond to your enquiry.</span>
        {isPreviewMode ? <> {previewNotice}</> : null}
      </p>
    </form>
  );
}
