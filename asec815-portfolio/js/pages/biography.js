import "../app.js";
import { api } from "../services/api.js";
import { qs } from "../utils/dom.js";
try { const data = await api.get("biography.json"); qs("[data-bio-heading]").textContent = data.heading; qs("[data-bio-copy]").innerHTML = data.paragraphs.map(p => `<p>${p}</p>`).join(""); qs("[data-bio-email]").href = `mailto:${data.email}`; qs("[data-bio-email]").textContent = data.email; qs("[data-bio-socials]").innerHTML = data.socials.map(s => `<a class="button" href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join(""); } catch (error) { console.error(error); }
