import { escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);

function resolveImage(src) {
  if (!src) return "";
  // Si ya es una URL externa (como Supabase), la devuelve tal cual
  if (/^https?:\/\//i.test(src)) return src;
  // Si es una ruta local, la resuelve desde la raíz del proyecto
  return new URL(src.replace(/^(\.\/|\/)/, ""), ROOT_URL).href;
}

export function projectCard(project) {
  const imageUrl = resolveImage(project.image);

  return `
    <article class="project-card">
      <img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(project.title)}" loading="lazy">
      <div class="card-copy">
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="card-meta">
          <span>${escapeHTML(project.type)}</span>
          <span>${escapeHTML(project.year)}</span>
        </div>
      </div>
    </article>
  `;
}