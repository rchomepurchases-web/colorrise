const serviceLabels: Record<string, string> = {
  interior: "Interior",
  exterior: "Exterior",
  cabinets: "Cabinets",
  "garage-floor": "Garage floor",
  commercial: "Commercial",
  other: "Something else",
};

export const callbackServiceValues = Object.keys(serviceLabels);

const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "landing_page"] as const;

export type CallbackLead = {
  name: string;
  phone: string;
  city: string;
  services: string[];
  message: string;
  attribution: Partial<Record<(typeof attributionKeys)[number], string>>;
};

export type CallbackError = "missing_fields" | "too_fast";

export function parseCallbackLead(formData: FormData, now = Date.now()): { ok: true; honeypot: false; lead: CallbackLead } | { ok: false; error: CallbackError } | { ok: true; honeypot: true } {
  if (String(formData.get("company_website") ?? "").trim()) {
    return { ok: true, honeypot: true };
  }

  const renderedAt = Number(formData.get("form_rendered_at") ?? "");
  if (Number.isFinite(renderedAt) && renderedAt > 0 && now >= renderedAt && now - renderedAt < 1500) {
    return { ok: false, error: "too_fast" };
  }

  const name = oneField(formData.get("name"), 80);
  const phone = oneField(formData.get("phone"), 40);
  const city = oneField(formData.get("city"), 80);
  const message = oneField(formData.get("message"), 2000);
  const phoneDigits = phone.replace(/\D/g, "");
  const consent = String(formData.get("consent") ?? "");
  const services = formData.getAll("service").map((value) => String(value)).filter((value) => value in serviceLabels);

  if (name.length < 2 || !/[a-zA-Z]/.test(name) || phoneDigits.length < 10 || phoneDigits.length > 15 || city.length < 2 || !/[a-zA-Z]/.test(city) || consent !== "Yes") {
    return { ok: false, error: "missing_fields" };
  }

  const attribution: CallbackLead["attribution"] = {};
  for (const key of attributionKeys) {
    const value = oneField(formData.get(key), 512);
    if (value) attribution[key] = value;
  }

  return { ok: true, honeypot: false, lead: { name, phone, city, services, message, attribution } };
}

export function callbackEmailText(lead: CallbackLead, submissionId: string, photoCount: number) {
  const needs = lead.services.map((value) => serviceLabels[value]).join(", ") || "Not specified";
  const lines = [
    "New lead from the free estimate page",
    "",
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    `City: ${lead.city}`,
    `Needs: ${needs}`,
    `Message: ${lead.message || "None"}`,
    `Photos: ${photoCount} attached`,
    "Consent: yes",
    "",
    "Source: free-estimate-landing",
    `Landing page: ${lead.attribution.landing_page || ""}`,
    `utm_source: ${lead.attribution.utm_source || ""}`,
    `utm_medium: ${lead.attribution.utm_medium || ""}`,
    `utm_campaign: ${lead.attribution.utm_campaign || ""}`,
    `utm_content: ${lead.attribution.utm_content || ""}`,
    `utm_term: ${lead.attribution.utm_term || ""}`,
    `gclid: ${lead.attribution.gclid || ""}`,
    "",
    `Submission: ${submissionId}`,
    `Submitted: ${new Date().toISOString()}`,
  ];
  return lines.join("\n");
}

function oneField(value: FormDataEntryValue | null, max: number) {
  return String(value ?? "").replace(/[\u0000]/g, "").trim().slice(0, max);
}

const signatures: { type: string; test: (bytes: Uint8Array) => boolean }[] = [
  { type: "image/jpeg", test: (bytes) => bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff },
  { type: "image/png", test: (bytes) => bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 },
  { type: "image/gif", test: (bytes) => bytes.length > 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38 },
  { type: "image/webp", test: (bytes) => bytes.length > 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50 },
];

export function imageContentType(bytes: Uint8Array) {
  return signatures.find((item) => item.test(bytes))?.type ?? null;
}

export function safePhotoName(name: string, index: number, contentType: string) {
  const extension = contentType === "image/png" ? "png" : contentType === "image/webp" ? "webp" : contentType === "image/gif" ? "gif" : "jpg";
  const base = name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40);
  return `${base || `photo-${index + 1}`}.${extension}`;
}
