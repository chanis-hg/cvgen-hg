// Anonymous visit statistics through Vercel Web Analytics (no cookie).
// Nothing runs in development or when the browser sends "Do Not Track".
// Never pass CV content here: names, text and links stay on the device.

export function startAnalytics() {
  if (!import.meta.env.PROD) return;
  if (navigator.doNotTrack === "1") return;
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);
}

export function track(name, data) {
  try {
    if (typeof window.va === "function") window.va("event", { name, data });
  } catch {
    // statistics must never break the app
  }
}
