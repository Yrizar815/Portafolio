import "../app.js";
import { api } from "../services/api.js";
import { qs } from "../utils/dom.js";
const target = qs("[data-video-grid]");
try { const data = await api.get("speedpaints.json"); target.innerHTML = (data.videos ?? []).map(video => `<article class="video-card reveal"><a href="${video.url || '#'}" ${video.url ? 'target="_blank" rel="noopener"' : 'aria-label="Video placeholder"'}><img src="../${video.thumbnail}" alt="${video.title}" loading="lazy"></a><h3>${video.title}</h3><p>${video.label}</p></article>`).join(""); } catch (error) { target.textContent = "Videos are temporarily unavailable."; }
