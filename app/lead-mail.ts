import nodemailer from "nodemailer";

export function leadEmailConfigured() {
  return Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
}

export function oneLine(value: string, max = 140) {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export async function sendLeadEmail({
  subject,
  text,
  attachments = [],
}: {
  subject: string;
  text: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
}) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    throw new Error("SMTP is not configured");
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || user,
    to: process.env.LEAD_EMAIL_TO || "rc@colorrisecoatings.com",
    subject: oneLine(subject, 180),
    text,
    attachments,
  });
}
