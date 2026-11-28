import "../app.js";
import { api } from "../services/api.js";
import { qs, escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);
const target = qs("[data-video-grid]");

function resolveAsset(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  return new URL(src.replace(/^(\.\/|\/)/, ""), ROOT_URL).href;
}

function renderVideoMedia(video) {
  const url = video.url || "";
  const poster = video.thumbnail ? `poster="${escapeHTML(resolveAsset(video.thumbnail))}"` : "";

  // Detecta si es un archivo de video directo (.mp4, .webm, .ogg)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return `
      <video controls preload="metadata" playsinline ${poster}>
        <source src="${escapeHTML(url)}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
    `;
  }

  // Respaldo por si algún video es un enlace externo (ej. YouTube) o placeholder
  return `
    <a href="${escapeHTML(url || "#")}" ${url ? 'target="_blank" rel="noopener"' : 'aria-label="Video placeholder"'}>
      <img src="${escapeHTML(resolveAsset(video.thumbnail))}" alt="${escapeHTML(video.title ?? "")}" loading="lazy">
    </a>
  `;
}

try {
  const data = await api.get("speedpaints.json");
  target.innerHTML = (data.videos ?? [])
    .map(
      (video) => `
        <article class="video-card">
          ${renderVideoMedia(video)}
          <h3>${escapeHTML(video.title ?? "")}</h3>
          <p>${escapeHTML(video.label ?? "")}</p>
        </article>
      `
    )
    .join("");
} catch (error) {
  target.textContent = "Videos are temporarily unavailable.";
}