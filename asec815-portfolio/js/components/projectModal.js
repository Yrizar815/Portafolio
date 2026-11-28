import { escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);

function resolveImage(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src)) return src;
  return new URL(src.replace(/^(\.\/|\/)/, ""), ROOT_URL).href;
}

export function initProjectModal() {
  let modal = document.querySelector("[data-project-modal]");

  if (!modal) {
    modal = document.createElement("dialog");
    modal.className = "project-modal";
    modal.setAttribute("data-project-modal", "");
    modal.innerHTML = `
      <div class="modal-surface">
        <button class="modal-close" type="button" data-modal-close aria-label="Close details">&times;</button>
        <div class="modal-body" data-modal-body></div>
      </div>
    `;
    document.body.appendChild(modal);

    // Cerrar con el botón X
    modal.querySelector("[data-modal-close]").addEventListener("click", () => modal.close());

    // Cerrar al hacer clic en el fondo oscuro (fuera del cuadro)
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  return function openProjectModal(project) {
    if (!project) return;
    const imageUrl = resolveImage(project.image);
    const body = modal.querySelector("[data-modal-body]");

    body.innerHTML = `
      <div class="modal-media">
        <img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(project.title)}">
      </div>
      <div class="modal-details">
        <span class="modal-eyebrow">${escapeHTML(project.category)} • ${escapeHTML(project.type)}</span>
        <h2>${escapeHTML(project.title)}</h2>
        <p class="modal-year">Year: ${escapeHTML(project.year)}</p>
        <p class="modal-description">${escapeHTML(project.description)}</p>
      </div>
    `;

    modal.showModal();
  };
}