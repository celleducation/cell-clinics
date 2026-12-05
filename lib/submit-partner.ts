// Retry only a rejection that occurred before the mail provider was called.
// A timeout or delivery error may be ambiguous and must never trigger a resend.
export type SubmissionError = "validation" | "verification" | "rateLimit" | "delivery" | "network";
export class PartnerSubmissionError extends Error {
  constructor(public reason: SubmissionError) { super(reason); }
}
export async function submitPartner(data: Record<string, string>) {
  const endpoint = "/api/partner-inquiry";
  try {
    for (let attempt = 0; attempt < 2; attempt++) {
      const response = await fetch(endpoint, {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data), signal: AbortSignal.timeout(30000)
      });
      const result = await response.json();
      if (response.ok && result.ok === true) return;
      if (result.code === "CHALLENGE_EXPIRED" && attempt === 0) {
        const challenge = await fetch(endpoint, {cache: "no-store", signal: AbortSignal.timeout(15000)});
        if (!challenge.ok) throw new PartnerSubmissionError(challenge.status === 429 ? "rateLimit" : "verification");
        const fresh = await challenge.json();
        if (typeof fresh.token !== "string" || !fresh.token) throw new PartnerSubmissionError("verification");
        data = {...data, formToken: fresh.token};
        await new Promise(resolve => setTimeout(resolve, 3100));
        continue;
      }
      throw new PartnerSubmissionError(response.status === 429 ? "rateLimit" : result.code === "VALIDATION" ? "validation" : result.code === "CHALLENGE_EXPIRED" ? "verification" : "delivery");
    }
  } catch (error) {
    if (error instanceof PartnerSubmissionError) throw error;
    throw new PartnerSubmissionError("network");
  }
}
