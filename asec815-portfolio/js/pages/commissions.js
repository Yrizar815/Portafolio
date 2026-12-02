import "../app.js";
import { api } from "../services/api.js";
import { submitCommissionForm } from "../services/web3formsService.js";
import { qs, escapeHTML } from "../utils/dom.js";

const ROOT_URL = new URL("../../", import.meta.url);

const target = qs("[data-commission-grid]");
const modal = qs("[data-commission-modal]");
const form = qs("[data-commission-form]");
const select = qs("[data-commission-select]");
const feedback = qs("[data-form-feedback]");
const submitBtn = qs("[data-submit-btn]");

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

        // 2. Poblar el <select> del formulario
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
            modal.show();
        });

        // 4. Cerrar modal (botón X o clic fuera)
        if (modal) {
            qs("[data-modal-close]", modal)?.addEventListener("click", () => modal.close());
            modal.addEventListener("click", (e) => {
                if (e.target === modal) modal.close();
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modal.open) modal.close();
        });

        // 5. Envío mediante Web3Forms
        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();

                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = "Sending...";
                }
                if (feedback) {
                    feedback.dataset.state = "pending";
                    feedback.textContent = "Sending your request...";
                }

                try {
                    await submitCommissionForm(form);

                    if (feedback) {
                        feedback.dataset.state = "success";
                        feedback.textContent = "Request sent! I will get back to you soon.";
                    }

                    form.reset();
                    if (window.hcaptcha) window.hcaptcha.reset();

                    setTimeout(() => {
                        modal?.close();
                        if (feedback) feedback.textContent = "";
                    }, 1800);
                } catch (error) {
                    if (feedback) {
                        feedback.dataset.state = "error";
                        feedback.textContent = error.message;
                    }
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = "Send Request";
                    }
                }
            });
        }
    } catch (error) {
        target.textContent = "Commissions are temporarily unavailable.";
    }
}