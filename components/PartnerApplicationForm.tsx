"use client";

import {FormEvent, useState} from "react";
import {useTranslations} from "next-intl";
import {Link} from "@/i18n/navigation";
import {partnerInquirySchema} from "@/lib/partner-inquiry";
import {submitPartner, PartnerSubmissionError, type SubmissionError} from "@/lib/submit-partner";
import {useFormChallenge} from "./useFormChallenge";

export function PartnerApplicationForm() {
  const t = useTranslations();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const {token, failed, retry} = useFormChallenge("/api/partner-inquiry");
  const [errorReason, setErrorReason] = useState<SubmissionError>("delivery");
  const [emailFallback, setEmailFallback] = useState("mailto:info@cell-education.com");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const website = String(formData.get("website") || "").trim();
    if (website && !/^https?:\/\//i.test(website)) {
      formData.set("website", `https://${website}`);
    }
    const data: Record<string, string> = Object.fromEntries(
      Array.from(formData.entries(), ([key, value]) => [key, String(value)])
    );
    const emailBody = [
      `Clinic Name: ${data.clinicName || ""}`,
      `Website: ${data.website || ""}`,
      `Country: ${data.country || ""}`,
      `Primary Contact: ${data.primaryContact || ""}`,
      `Email: ${data.email || ""}`,
      `Phone: ${data.phone || ""}`,
      `Profession: ${data.profession || ""}`,
      `Clinic Type: ${data.clinicType || ""}`
    ].join("\n");
    setEmailFallback(
      `mailto:info@cell-education.com?subject=${encodeURIComponent("New Cell Clinics Partner Application")}&body=${encodeURIComponent(emailBody)}`
    );
    const parsed = partnerInquirySchema.safeParse(data);
    if (!parsed.success) {
      setErrorReason("validation");
      setStatus("error");
      const field = form.elements.namedItem(String(parsed.error.issues[0]?.path[0]));
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
        field.setCustomValidity(t("formApi.validation"));
        field.reportValidity();
      }
      return;
    }
    setStatus("sending");
    try {
      await submitPartner(parsed.data as Record<string, string>);
      setStatus("success");
      form.reset();
    } catch (error) {
      setErrorReason(error instanceof PartnerSubmissionError ? error.reason : "network");
      setStatus("error");
    }
  }

  if (status === "success") {
    return <div className="form-success card" role="status"><h2>{t("form.success")}</h2></div>;
  }

  return (
    <form className="partner-form card" onSubmit={submit} onInput={(event) => {
      const field = event.target;
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) field.setCustomValidity("");
    }}>
      <input type="hidden" name="formToken" value={token} />
      <input className="honeypot" type="text" name="companyFax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-grid">
        <label>{t("form.clinicName")}<input name="clinicName" minLength={2} maxLength={160} autoComplete="organization" required /></label>
        <label>{t("form.website")}<input name="website" maxLength={240} type="text" inputMode="url" autoCapitalize="none" autoCorrect="off" placeholder="www.example.com" /></label>
        <label>{t("form.country")}<input name="country" minLength={2} maxLength={100} autoComplete="country-name" required /></label>
        <label>{t("form.primaryContact")}<input name="primaryContact" minLength={2} maxLength={160} autoComplete="name" required /></label>
        <label>{t("form.email")}<input name="email" maxLength={200} type="email" autoComplete="email" required /></label>
        <label>{t("form.phone")}<input name="phone" maxLength={80} type="tel" autoComplete="tel" /></label>
        <label>{t("form.profession")}<select name="profession" required defaultValue=""><option value="" disabled>{t("form.profession")}</option><option>{t("form.professionPhysician")}</option><option>{t("form.professionHeilpraktiker")}</option><option>{t("form.professionOwner")}</option><option>{t("form.professionLongevity")}</option><option>{t("form.professionHealth")}</option><option>{t("form.professionFunctional")}</option><option>{t("form.professionOther")}</option></select></label>
        <label>{t("form.clinicType")}<input name="clinicType" minLength={2} maxLength={120} required placeholder={t("form.clinicTypePlaceholder")} /></label>
      </div>
      <label className="consent"><input type="checkbox" name="consent" required /> <span>{t("apply.consent")} <Link href="/datenschutz">{t("footer.privacy")}</Link></span></label>
      <button className="button button-primary form-submit" type="submit" disabled={!token || status === "sending"}>
        {status === "sending" ? t("form.sending") : t("apply.submit")}
      </button>
      {failed && status !== "error" && <div className="form-privacy" role="status">
        <p>{t("formApi.unavailable")}</p>
        <button className="button button-secondary" type="button" onClick={retry}>{t("formApi.retry")}</button>
        <p><a href="mailto:info@cell-education.com">info@cell-education.com</a></p>
      </div>}
      {status === "error" && (
        <div className="form-error" role="alert">
          <p>{t(`formApi.${errorReason}`)}</p>
          <a className="text-link" href={emailFallback}>{t("formApi.emailFallback")}</a>
        </div>
      )}
    </form>
  );
}
