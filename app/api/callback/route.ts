import { NextResponse } from "next/server";
import { callbackEmailText, imageContentType, parseCallbackLead, safePhotoName } from "../../callback-lead";
import { leadEmailConfigured, oneLine, sendLeadEmail } from "../../lead-mail";

export const runtime = "nodejs";

const maxPhotos = 4;
const maxEachBytes = 1_500_000;
const maxTotalBytes = 4_000_000;
const hits = new Map<string, number[]>();

function wantsJson(request: Request) {
  return request.headers.get("accept")?.includes("application/json");
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 15 * 60 * 1000);
  if (recent.length >= 5) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function failure(request: Request, error: string, status: number) {
  if (wantsJson(request)) return NextResponse.json({ ok: false, error }, { status });
  return NextResponse.redirect(new URL(`/free-estimate?error=${encodeURIComponent(error)}#callback`, request.url), 303);
}

function success(request: Request, submissionId: string) {
  if (wantsJson(request)) return NextResponse.json({ ok: true, submission_id: submissionId });
  return NextResponse.redirect(new URL("/free-estimate?sent=1#callback", request.url), 303);
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return failure(request, "invalid_photos", 400);
  }

  const parsed = parseCallbackLead(formData);
  if (parsed.ok && parsed.honeypot) return success(request, "accepted");
  if (limited(clientIp(request))) return failure(request, "temporarily_unavailable", 429);
  if (!parsed.ok) return failure(request, parsed.error, 400);

  const files = formData.getAll("photos").filter((item): item is File => item instanceof File && item.size > 0);
  if (files.length > maxPhotos) return failure(request, "too_many_photos", 400);

  const attachments: { filename: string; content: Buffer; contentType: string }[] = [];
  let total = 0;
  for (const [index, file] of files.entries()) {
    if (file.size > maxEachBytes) return failure(request, "invalid_photos", 400);
    total += file.size;
    if (total > maxTotalBytes) return failure(request, "invalid_photos", 400);
    const bytes = new Uint8Array(await file.arrayBuffer());
    const contentType = imageContentType(bytes);
    if (!contentType) return failure(request, "invalid_photos", 400);
    attachments.push({ filename: safePhotoName(file.name, index, contentType), content: Buffer.from(bytes), contentType });
  }

  if (!leadEmailConfigured()) {
    console.error("SMTP_USER or SMTP_PASS is not configured");
    return failure(request, "temporarily_unavailable", 503);
  }

  const submissionId = crypto.randomUUID();
  const lead = parsed.lead;
  try {
    await sendLeadEmail({
      subject: `New Facebook landing page lead: ${oneLine(lead.name)}, ${oneLine(lead.city)}`,
      text: callbackEmailText(lead, submissionId, attachments.length),
      attachments,
    });
  } catch (error) {
    console.error("Free estimate email failed", { submissionId, error });
    return failure(request, "temporarily_unavailable", 502);
  }

  return success(request, submissionId);
}
