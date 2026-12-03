import { BUSINESS_INFO } from "@/lib/seo-config";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** "09:00" -> "9:00 AM" */
function to12h(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Opening hours from BUSINESS_INFO, with consecutive identical days merged. */
export function openingHours(): { days: string; time: string }[] {
  const byDay = new Map<string, string>();
  for (const entry of BUSINESS_INFO.openingHours) {
    const [day, range] = entry.split(" ");
    const [open, close] = range.split("-");
    byDay.set(day, `${to12h(open)} – ${to12h(close)}`);
  }
  const rows: { start: string; end: string; time: string }[] = [];
  for (const day of DAYS) {
    const time = byDay.get(day) ?? "Closed";
    const last = rows[rows.length - 1];
    if (last && last.time === time) last.end = day;
    else rows.push({ start: day, end: day, time });
  }
  const short = (d: string) => d.slice(0, 3);
  return rows.map((r) => ({
    days: r.start === r.end ? r.start : `${short(r.start)} – ${short(r.end)}`,
    time: r.time,
  }));
}

/** "+918488988984" -> "+91 84889 88984" */
export const formatPhone = (phone: string) => phone.replace(/^\+91(\d{5})(\d{5})$/, "+91 $1 $2");

export const PHONE_DISPLAY = formatPhone(BUSINESS_INFO.phone);
export const PHONE_ALT_DISPLAY = formatPhone(BUSINESS_INFO.phoneAlt);
export const WHATSAPP_URL = `https://wa.me/${BUSINESS_INFO.phoneAlt.slice(1)}`;

const a = BUSINESS_INFO.address;

/** The campus street address as written on the page, matching the Google Business Profile. */
export const CAMPUS_ADDRESS = `${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}`;
