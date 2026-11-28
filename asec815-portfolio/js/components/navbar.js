import { qs, qsa } from "../utils/dom.js";
import { getLogo } from "../services/logoService.js";
export function initNavbar() {
  const toggle = qs("[data-menu-toggle]"), nav = qs("[data-nav]");
  toggle?.addEventListener("click", () => { const open = nav.classList.toggle("is-open"); toggle.setAttribute("aria-expanded", String(open)); });
  const current = location.pathname.split("/").pop() || "index.html";
  qsa("[data-nav] a").forEach(link => { if (link.getAttribute("href")?.endsWith(current)) link.classList.add("active"); });
  const brand = qs("[data-brand]");
  getLogo().then(logo => { if (brand && logo.name) brand.textContent = logo.name; }).catch(() => { });
}
