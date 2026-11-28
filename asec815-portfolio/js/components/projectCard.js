import { escapeHTML } from "../utils/dom.js";
export function projectCard(project) {
  const imageUrl = new URL(project.image, document.baseURI).href;
  return `<article class="project-card reveal"><img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(project.title)}" loading="lazy"><div class="card-copy"><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p><div class="card-meta"><span>${escapeHTML(project.type)}</span><span>${escapeHTML(project.year)}</span></div></div></article>`;
}
