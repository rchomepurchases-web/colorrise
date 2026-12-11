"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { browserLeadAttribution, leadTrackingKeys } from "../lead-attribution";

const callFallback = "We couldn't send your request. Please call (602) 962-7619.";

const services = [
  ["interior", "Interior"],
  ["exterior", "Exterior"],
  ["cabinets", "Cabinets"],
  ["garage-floor", "Garage floor"],
  ["commercial", "Commercial"],
  ["other", "Something else"],
] as const;

async function shrinkPhoto(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("type");
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("canvas");
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
    if (!blob || blob.size > 1_200_000) throw new Error("large");
    const base = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "") || "photo";
    return new File([blob], `${base}.jpg`, { type: "image/jpeg" });
  } catch (error) {
    if (file.size <= 1_200_000 && file.type.startsWith("image/")) return file;
    throw error;
  }
}

export default function CallbackForm({ initialSent = false, initialError = false }: { initialSent?: boolean; initialError?: boolean }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(initialSent ? "success" : "idle");
  const [message, setMessage] = useState(initialError ? callFallback : "");

  function syncTracking(form: HTMLFormElement) {
    const attribution = browserLeadAttribution();
    for (const key of ["landing_page", ...leadTrackingKeys] as const) {
      const input = form.elements.namedItem(key);
      if (input instanceof HTMLInputElement) input.value = attribution[key] ?? "";
    }
    const started = form.elements.namedItem("form_rendered_at");
    if (started instanceof HTMLInputElement && !started.value) started.value = String(Date.now());
  }

  useEffect(() => {
    if (formRef.current) syncTracking(formRef.current);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    setStatus("submitting");
    setMessage("");

    syncTracking(form);
    const formData = new FormData(form);
    formData.delete("photos");
    const input = form.elements.namedItem("photos");
    const selected = input instanceof HTMLInputElement && input.files ? Array.from(input.files) : [];
    if (selected.length > 4) {
      setStatus("error");
      setMessage("Please choose up to 4 photos, or text them to (602) 962-7619.");
      return;
    }
    try {
      for (const file of selected) formData.append("photos", await shrinkPhoto(file));
    } catch {
      setStatus("error");
      setMessage("Those photos could not be prepared. Please text them to (602) 962-7619, or send the form without photos.");
      return;
    }

    try {
      const response = await fetch("/api/callback", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        const error = String(result?.error ?? "");
        setStatus("error");
        if (error === "invalid_photos") {
          setMessage("Please send JPG or PNG photos, or call (602) 962-7619.");
        } else if (error === "too_many_photos") {
          setMessage("Please choose up to 4 photos, or text them to (602) 962-7619.");
        } else if (error === "missing_fields") {
          setMessage("Please add your name, phone, city, and consent. Or call (602) 962-7619.");
        } else if (error === "too_fast") {
          setMessage("Please wait a moment and try again, or call (602) 962-7619.");
        } else {
          setMessage(callFallback);
        }
        return;
      }

      const attribution = browserLeadAttribution();
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({
        event: "generate_lead",
        lead_source: "free-estimate-landing",
        submission_id: result.submission_id,
        ...attribution,
      });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(callFallback);
    }
  }

  if (status === "success") {
    return <p className="thanks" role="status">Thanks! We&apos;ll contact you soon to set up your estimate visit.</p>;
  }

  return (
    <form ref={formRef} className="cb-form" action="/api/callback" method="post" encType="multipart/form-data" onSubmit={onSubmit} data-lead-form="free_estimate_callback">
      <div className="hp" aria-hidden="true">
        <label>Leave this empty<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input type="hidden" name="lead_source" value="free-estimate-landing" />
      <input type="hidden" name="form_rendered_at" defaultValue="" />
      <input type="hidden" name="landing_page" defaultValue="" />
      {leadTrackingKeys.map((key) => <input key={key} type="hidden" name={key} defaultValue="" />)}

      <label><span>Name</span><input type="text" name="name" autoComplete="name" required /></label>
      <label><span>Phone</span><input type="tel" name="phone" autoComplete="tel" inputMode="tel" required /></label>
      <label className="full"><span>City</span><input type="text" name="city" autoComplete="address-level2" required /></label>
      <fieldset className="checks full">
        <legend>What needs painting? <small>(check all that apply)</small></legend>
        <div className="check-grid">
          {services.map(([value, label]) => (
            <label className="check" key={value}><input type="checkbox" name="service" value={value} /> {label}</label>
          ))}
        </div>
      </fieldset>
      <label className="full"><span>Message <small>(optional)</small></span><textarea name="message" placeholder="Rooms, colors, HOA colors, timing, anything else we should know." /></label>
      <div className="upload full">
        <label>
          <span>Photos <small>(optional)</small></span>
          <input type="file" name="photos" accept="image/*" multiple />
        </label>
        <p>Pictures of the walls, rooms or cabinets help us prepare for your estimate. Up to 4 photos.</p>
      </div>
      <label className="consent full">
        <input type="checkbox" name="consent" value="Yes" required />
        <span>I agree that Color Rise Coatings may contact me by call or text about my estimate. Consent is not a condition of purchase. Message and data rates may apply.</span>
      </label>
      <div className="full">
        <button className="btn spectrum" type="submit" data-track="form_submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending your request…" : "Request my callback"} <span className="arr">↗</span>
        </button>
        <p className="reassure">No obligation. Your information is used only to respond to your request. See our <a href="/privacy-policy">Privacy Policy</a>.</p>
        {status === "error" && <p className="form-error" role="alert">{message}</p>}
      </div>
    </form>
  );
}
