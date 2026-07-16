declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackCtaClick(params: { cta_name: string; cta_location: string }) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({
    event: "cta_click",
    ...params,
  });
}
