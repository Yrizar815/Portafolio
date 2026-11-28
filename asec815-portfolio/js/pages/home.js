import "../app.js";
import { getFeaturedProjects } from "../services/projectService.js";
import { projectCard } from "../components/projectCard.js";
import { qs } from "../utils/dom.js";
const target = qs("[data-featured-projects]");
try { const projects = await getFeaturedProjects(); if (target) target.innerHTML = projects.slice(0, 3).map(projectCard).join(""); } catch (error) { if (target) target.textContent = "Projects are temporarily unavailable."; }
