import { track } from "./analytics";

export async function shareWura(t, source) {
  track("share_click", { source });
  const url = window.location.origin + "/";
  const text = t("share.text");
  try {
    if (navigator.share) {
      await navigator.share({ title: t("app.name"), text, url });
      return;
    }
  } catch {
    return;
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
}
