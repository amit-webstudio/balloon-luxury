import { hasAnalyticsConsent, hasMarketingConsent } from "./consent";

export type TrackingEventName =
  | "whatsapp_click"
  | "call_click"
  | "book_now_click"
  | "lead_form_submit"
  | "city_selected"
  | "service_view"
  | "service_card_click"
  | "gallery_open"
  | "popup_submit";

export type TrackingParams = {
  page_path?: string;
  page_type?: string;
  city_slug?: string;
  service_slug?: string;
  article_slug?: string;
  button_location?: string;
  selector_location?: string;
  popup_type?: string;
  gallery_item?: string;
  form_location?: string;
};

type GtagFunction = (
  command: "event" | "config" | "consent" | "js",
  target: string | Date,
  params?: Record<string, string | boolean>,
) => void;

type FbqFunction = (
  command: "track" | "trackCustom" | "consent",
  eventName: string,
  params?: TrackingParams,
) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
    fbq?: FbqFunction;
    __ewdGtmLoaded?: boolean;
  }
}

const metaStandardEvents: Partial<Record<TrackingEventName, string>> = {
  lead_form_submit: "Lead",
  whatsapp_click: "Contact",
  call_click: "Contact",
};

function cleanParams(params: TrackingParams = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => Boolean(value)),
  ) as TrackingParams;
}

function currentPagePath() {
  if (typeof window === "undefined") return undefined;
  return window.location.pathname;
}

function trackGoogleEvent(
  eventName: string,
  eventParams: TrackingParams,
) {
  const hasGtmConsent = hasAnalyticsConsent() || hasMarketingConsent();

  if (
    hasGtmConsent &&
    window.__ewdGtmLoaded &&
    Array.isArray(window.dataLayer)
  ) {
    window.dataLayer.push({ event: eventName, ...eventParams });
    return true;
  }

  if (hasAnalyticsConsent() && typeof window.gtag === "function") {
    window.gtag("event", eventName, eventParams);
    return true;
  }

  return false;
}

export function trackGooglePageView(params: TrackingParams = {}) {
  if (typeof window === "undefined") return false;

  return trackGoogleEvent(
    "page_view",
    cleanParams({
      page_path: currentPagePath(),
      ...params,
    }),
  );
}

export function trackMetaPageView(params: TrackingParams = {}) {
  if (
    typeof window === "undefined" ||
    !hasMarketingConsent() ||
    typeof window.fbq !== "function"
  ) {
    return false;
  }

  window.fbq(
    "track",
    "PageView",
    cleanParams({
      page_path: currentPagePath(),
      ...params,
    }),
  );
  return true;
}

export function trackEvent(
  eventName: TrackingEventName,
  params: TrackingParams = {},
) {
  if (typeof window === "undefined") return;

  const eventParams = cleanParams({
    page_path: currentPagePath(),
    ...params,
  });

  trackGoogleEvent(eventName, eventParams);

  if (hasMarketingConsent() && typeof window.fbq === "function") {
    const metaEventName = metaStandardEvents[eventName];

    if (metaEventName) {
      window.fbq("track", metaEventName, eventParams);
      return;
    }

    window.fbq("trackCustom", eventName, eventParams);
  }
}

export function trackPageView(params: TrackingParams = {}) {
  trackGooglePageView(params);
  trackMetaPageView(params);
}

export const trackWhatsAppClick = (
  buttonLocation?: string,
  params: TrackingParams = {},
) => {
  trackEvent("whatsapp_click", {
    ...params,
    button_location: buttonLocation,
  });
};

export const trackCallClick = (
  buttonLocation?: string,
  params: TrackingParams = {},
) => {
  trackEvent("call_click", {
    ...params,
    button_location: buttonLocation,
  });
};

export const trackBookNowClick = (
  buttonLocation?: string,
  params: TrackingParams = {},
) => {
  trackEvent("book_now_click", {
    ...params,
    button_location: buttonLocation,
  });
};

export const trackLeadFormSubmit = (
  formLocation?: string,
  params: TrackingParams = {},
) => {
  trackEvent("lead_form_submit", {
    ...params,
    form_location: formLocation,
  });
};

export const trackCitySelected = (
  citySlug: string,
  selectorLocation?: string,
) => {
  trackEvent("city_selected", {
    city_slug: citySlug,
    selector_location: selectorLocation,
  });
};

export const trackServiceView = (
  serviceSlug: string,
  params: TrackingParams = {},
) => {
  trackEvent("service_view", {
    ...params,
    service_slug: serviceSlug,
  });
};

export const trackServiceCardClick = (
  serviceSlug: string,
  params: TrackingParams = {},
) => {
  trackEvent("service_card_click", {
    ...params,
    service_slug: serviceSlug,
  });
};

export const trackGalleryOpen = (
  galleryItem: string,
  params: TrackingParams = {},
) => {
  trackEvent("gallery_open", {
    ...params,
    gallery_item: galleryItem,
  });
};

export const trackPopupSubmit = (
  popupType?: string,
  params: TrackingParams = {},
) => {
  trackEvent("popup_submit", {
    ...params,
    popup_type: popupType,
  });
};

export const trackBookingClick = trackBookNowClick;
export const trackExitOfferClaim = trackPopupSubmit;
