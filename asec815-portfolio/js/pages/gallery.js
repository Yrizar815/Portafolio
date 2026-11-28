import "../app.js";
import { getProjects } from "../services/projectService.js";
import { projectCard } from "../components/projectCard.js";
import { initProjectModal } from "../components/projectModal.js";
import { qs, qsa } from "../utils/dom.js";

const target = qs("[data-project-grid]");

try {
  const projects = await getProjects();
  const openModal = initProjectModal();

  const render = (category = "All") => {
    const filtered = category === "All"
      ? projects
      : projects.filter((p) => p.category === category);
    target.innerHTML = filtered.map(projectCard).join("");
  };

  render();

  // Filtros por categoría
  qsa("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      qsa("[data-filter]").forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      render(button.dataset.filter);
    })
  );

  // Abrir detalle al hacer clic en una tarjeta
  target.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    const selected = projects.find((p) => p.id === card.dataset.projectId);
    openModal(selected);
  });

  // Abrir detalle al presionar Enter sobre una tarjeta enfocada
  target.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    const selected = projects.find((p) => p.id === card.dataset.projectId);
    openModal(selected);
  });
} catch (error) {
  target.textContent = "Projects are temporarily unavailable.";
}