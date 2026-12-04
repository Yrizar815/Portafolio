import { escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);

function resolveImage(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  return new URL(src.replace(/^(\.\/|\/)/, ""), ROOT_URL).href;
}

export function projectCard(project) {
  const imageUrl = resolveImage(project.image);

  return `
    <article class="project-card" data-project-id="${escapeHTML(project.id)}" data-category="${escapeHTML(project.category || "")}" tabindex="0" role="button" aria-label="View ${escapeHTML(project.title)}">
      <img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(project.title)}" loading="lazy">
      <div class="card-copy">
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        <div class="card-meta">
          <span>${escapeHTML(project.type || project.category || "")}</span>
          <span>${escapeHTML(project.year)}</span>
        </div>
      </div>
    </article>
  `;
}