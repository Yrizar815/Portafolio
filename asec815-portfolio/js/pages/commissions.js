import "../app.js";
import { api } from "../services/api.js";
import { qs } from "../utils/dom.js";
const target = qs("[data-commission-grid]");
try { const data = await api.get("commissions.json"); target.innerHTML = (data.services ?? []).map((service, i) => `<article class="commission-card reveal"><div class="service-art"><span>0${i + 1}</span></div><h3>${service.name}</h3><div class="price">${service.price}</div><p>${service.description}</p><a class="button" href="mailto:hello@example.com?subject=${encodeURIComponent("Commission request: " + service.name)}">Request commission</a></article>`).join(""); } catch (error) { target.textContent = "Commission information is temporarily unavailable."; }
