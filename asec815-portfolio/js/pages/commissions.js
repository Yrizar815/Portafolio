import "../app.js";
import { api } from "../services/api.js";
import { qs, escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);
const ARTIST_EMAIL = "asec815.art@gmail.com"; // Cambia esto por tu correo real

const target = qs("[data-commission-grid]");
const modal = qs("[data-commission-modal]");
const form = qs("[data-commission-form]");
const select = qs("[data-commission-select]");
const feedback = qs("[data-form-feedback]");

function resolveImage(src) {
    if (!src) return "";
    if (/^https?:\/\//i.test(src)) return src;
    return new URL(src.replace(/^(\.\/|\/)/, ""), ROOT_URL).href;
}

if (target) {
    try {
        const data = await api.get("commissions.json");
        const items = Array.isArray(data)
            ? data
            : (data.commissions ?? data.services ?? data.tiers ?? []);

        // 1. Renderizar tarjetas
        target.innerHTML = items
            .map((item, index) => {
                const imageUrl = resolveImage(item.image);
                const fallbackLabel = String(index + 1).padStart(2, "0");
                const optionValue = `${item.title} (${item.price})`;

                return `
          <article class="commission-card">
            <div class="service-art">
              ${imageUrl
                        ? `<img src="${escapeHTML(imageUrl)}" alt="${escapeHTML(item.title)}" loading="lazy">`
                        : `<span>${escapeHTML(fallbackLabel)}</span>`
                    }
            </div>
            <h3>${escapeHTML(item.title)}</h3>
            <div class="price">${escapeHTML(item.price)}</div>
            <p>${escapeHTML(item.description)}</p>
            <button
              class="button"
              type="button"
              data-request-btn
              data-commission-value="${escapeHTML(optionValue)}"
            >
              ${escapeHTML(item.buttonLabel || "Request")}
            </button>
          </article>
        `;
            })
            .join("");

        // 2. Poblar el <select> del formulario con las mismas opciones
        if (select) {
            select.innerHTML = items
                .map((item) => {
                    const val = `${item.title} (${item.price})`;
                    return `<option value="${escapeHTML(val)}">${escapeHTML(val)}</option>`;
                })
                .join("");
        }

        // 3. Abrir el modal con la comisión seleccionada
        target.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-request-btn]");
            if (!btn || !modal) return;

            if (select) select.value = btn.dataset.commissionValue;
            if (feedback) feedback.textContent = "";
            modal.showModal();
        });

        // 4. Cerrar modal (botón X o clic fuera)
        if (modal) {
            qs("[data-modal-close]", modal)?.addEventListener("click", () => modal.close());
            modal.addEventListener("click", (e) => {
                if (e.target === modal) modal.close();
            });
        }

        // 5. Manejar envío del formulario
        if (form) {
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const type = formData.get("commissionType");
                const name = formData.get("clientName");
                const email = formData.get("clientEmail");
                const reference = formData.get("referenceUrl") || "None provided";
                const details = formData.get("details");

                const subject = encodeURIComponent(`Commission Request: ${type} — ${name}`);
                const body = encodeURIComponent(
                    `Name: ${name}\nEmail: ${email}\nCommission Type: ${type}\nReference: ${reference}\n\nDetails:\n${details}`
                );

                if (feedback) {
                    feedback.textContent = "Opening your email client with your request details...";
                }

                window.location.href = `mailto:${ARTIST_EMAIL}?subject=${subject}&body=${body}`;

                setTimeout(() => {
                    form.reset();
                    modal?.close();
                }, 1200);
            });
        }
    } catch (error) {
        target.textContent = "Commissions are temporarily unavailable.";
    }
}