import "../app.js";
import { getProjects } from "../services/projectService.js";
import { projectCard } from "../components/projectCard.js";
import { qs, qsa } from "../utils/dom.js";
const target = qs("[data-project-grid]");
try {
    const projects = await getProjects();
    console.log(projects)
    const render = (category = "All") => { const filtered = category === "All" ? projects : projects.filter(p => p.category === category); target.innerHTML = filtered.map(projectCard).join(""); };
    render();
    qsa("[data-filter]").forEach(button => button.addEventListener("click", () => { qsa("[data-filter]").forEach(b => b.classList.remove("active")); button.classList.add("active"); render(button.dataset.filter); }));
} catch (error) { target.textContent = "Projects are temporarily unavailable."; }
