import ReactGA from "react-ga4";

const MEASUREMENT_ID = "G-GT7960BTZ5";
let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined") return;
  ReactGA.initialize(MEASUREMENT_ID);
  initialized = true;
}

export function trackEvent(params) {
  try {
    ReactGA.event(params);
  } catch (e) {
    console.warn("GA event failed", e);
  }
}
