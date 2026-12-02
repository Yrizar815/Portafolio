const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "32497779-df91-46f2-91f6-52c69632ce5a";

function submitViaHiddenIframe(formElement, subjectText) {
  return new Promise((resolve) => {
    const iframeName = "web3forms_hidden_target";
    let iframe = document.querySelector(`iframe[name="${iframeName}"]`);

    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.name = iframeName;
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }

    // Asegura inputs ocultos con access_key, from_name y subject
    const hiddenFields = {
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: "ASEC 815 Portfolio",
      subject: subjectText,
    };

    const tempInputs = Object.entries(hiddenFields).map(([name, value]) => {
      let input = formElement.querySelector(`input[name="${name}"]`);
      if (!input) {
        input = document.createElement("input");
        input.type = "hidden";
        input.name = name;
        formElement.appendChild(input);
      }
      input.value = value;
      return input;
    });

    const prevAction = formElement.action;
    const prevMethod = formElement.method;
    const prevTarget = formElement.target;

    formElement.action = WEB3FORMS_ENDPOINT;
    formElement.method = "POST";
    formElement.target = iframeName;

    iframe.onload = () => {
      formElement.action = prevAction;
      formElement.method = prevMethod;
      formElement.target = prevTarget;
      tempInputs.forEach((el) => el.remove());
      resolve({ success: true });
    };

    HTMLFormElement.prototype.submit.call(formElement);
  });
}

export async function submitCommissionForm(formElement) {
  const formData = new FormData(formElement);

  const captchaToken = formData.get("h-captcha-response");
  if (!captchaToken) {
    throw new Error("Please complete the captcha verification before sending.");
  }

  const subjectText = `Commission Request: ${formData.get("commissionType")} — ${formData.get("clientName")}`;

  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("from_name", "ASEC 815 Portfolio");
  formData.append("subject", subjectText);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || "Could not send your request. Please try again.");
    }
    return result;
  } catch (err) {
    // Si es un TypeError (bloqueo CORS en localhost/127.0.0.1), usa el fallback sin CORS
    if (err instanceof TypeError) {
      return submitViaHiddenIframe(formElement, subjectText);
    }
    throw err;
  }
}