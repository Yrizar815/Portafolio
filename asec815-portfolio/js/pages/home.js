import "../app.js";
import { getFeaturedProjects } from "../services/projectService.js";
import { projectCard } from "../components/projectCard.js";
import { initProjectModal } from "../components/projectModal.js";
import { qs } from "../utils/dom.js";

const target =
  qs("[data-featured-grid]") ||
  qs("[data-featured]") ||
  qs("[data-project-grid]") ||
  qs(".project-grid");

if (target) {
  try {
    const featured = await getFeaturedProjects();
    const openModal = initProjectModal();

    target.innerHTML = featured.map(projectCard).join("");

    target.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (!card) return;
      const selected = featured.find((p) => p.id === card.dataset.projectId);
      openModal(selected);
    });

    target.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const card = e.target.closest("[data-project-id]");
      if (!card) return;
      const selected = featured.find((p) => p.id === card.dataset.projectId);
      openModal(selected);
    });
  } catch (error) {
    target.textContent = "Featured projects are temporarily unavailable.";
  }
}