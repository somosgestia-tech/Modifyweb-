/**
 * Configuración central de contacto de Modify.
 * Cambia aquí el correo o el WhatsApp y se actualiza en toda la web.
 */
export const EMAIL = "somosgestia@gmail.com";
export const WHATSAPP_NUMBER = "34663875131"; // formato internacional, sin "+"
export const WHATSAPP_DISPLAY = "+34 663 87 51 31";

/** Envío directo de formularios al correo (FormSubmit, sin servidor propio). */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`;

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WA_GENERIC = waLink("Hola Modify, quiero información sobre un proyecto.");
export const WA_DOUBT = waLink("Hola Modify, tengo una duda sobre mi proyecto.");

export function mailtoLink(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type SendResult = { ok: true } | { ok: false };

/**
 * Envía el formulario directamente al correo de Modify.
 * Devuelve ok:false si la red falla para que la interfaz ofrezca el plan B (correo / WhatsApp).
 */
export async function sendLead(subject: string, fields: Record<string, string>): Promise<SendResult> {
  const payload = { _subject: subject, _template: "table", _captcha: "false", _replyto: fields["Email"] ?? "", ...fields };
  if (typeof navigator !== "undefined" && navigator.onLine === false) return { ok: false };
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false };
    const data = await res.json().catch(() => ({}));
    if (data && (data.success === "false" || data.success === false)) return { ok: false };
    return { ok: true };
  } catch {
    // Plan B: algunos entornos (vista previa, archivo local) bloquean fetch; un formulario clásico
    // enviado a un iframe oculto no depende de CORS.
    return postViaHiddenForm(payload);
  }
}

function postViaHiddenForm(payload: Record<string, string>): Promise<SendResult> {
  return new Promise((resolve) => {
    try {
      const name = "modify-sink-" + Date.now();
      const iframe = document.createElement("iframe");
      iframe.name = name;
      iframe.style.display = "none";
      const form = document.createElement("form");
      form.method = "POST";
      form.action = `https://formsubmit.co/${EMAIL}`;
      form.target = name;
      form.style.display = "none";
      Object.entries(payload).forEach(([k, v]) => {
        const i = document.createElement("input");
        i.type = "hidden"; i.name = k; i.value = v;
        form.appendChild(i);
      });
      document.body.append(iframe, form);
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        setTimeout(() => { iframe.remove(); form.remove(); }, 1000);
        resolve({ ok });
      };
      iframe.addEventListener("load", () => finish(true));
      setTimeout(() => finish(false), 9000);
      form.submit();
    } catch {
      resolve({ ok: false });
    }
  });
}
