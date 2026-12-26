export interface SiteConfig {
  readonly brandName: string;
  readonly agentName: string;
  readonly projectName: string;
  readonly city: string;
  readonly sampleLocality: string;
  readonly reraLabel: string;
  readonly emailPlaceholder: string;
  readonly demoMode: boolean;
  readonly whatsappNumber: string;
  readonly phoneNumber: string;
  readonly siteUrl: string;
  readonly isWhatsappConfigured: boolean;
  readonly isPhoneConfigured: boolean;
}

const rawWhatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const rawPhone = (process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "").trim();

export const siteConfig: SiteConfig = {
  brandName: "Sample Realty",
  agentName: "Sample Realty Advisory",
  projectName: "Sample Heights",
  city: "Sample City",
  sampleLocality: "Sector 00, Demo Nagar (fictional)",
  reraLabel: "SAMPLE-RERA-000000 (fictional)",
  emailPlaceholder: "demo@example.invalid",
  demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
  whatsappNumber: rawWhatsapp,
  phoneNumber: rawPhone,
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim(),
  isWhatsappConfigured: rawWhatsapp.length >= 10,
  isPhoneConfigured: rawPhone.length >= 10,
};

export function buildWhatsappHref(message: string): string | null {
  if (!siteConfig.isWhatsappConfigured) return null;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function buildTelHref(): string | null {
  if (!siteConfig.isPhoneConfigured) return null;
  const sanitized = siteConfig.phoneNumber.replace(/[^\d+]/g, "");
  if (sanitized.length < 10) return null;
  return `tel:${sanitized}`;
}
