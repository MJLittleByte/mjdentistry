// WhatsApp enquiry helper shared by all mockups. Nothing is stored or sent anywhere except WhatsApp.
// Each page sets its number and clinic name with <body data-wa-number="91…" data-clinic="…">.
const WA_NUMBER = document.body.dataset.waNumber || "919962466160";
const CLINIC = document.body.dataset.clinic || "M.J. Dental Clinic";

function waLink(text) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll("[data-wa]").forEach((el) => {
  el.href = waLink(el.dataset.wa || `Hello ${CLINIC}, I have a question.`);
  el.target = "_blank";
  el.rel = "noopener";
});

document.querySelectorAll("form[data-wa-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const lines = [
      `Hello ${CLINIC}, I would like to enquire.`,
      d.get("name") && `Name: ${d.get("name")}`,
      d.get("patient") && `Patient: ${d.get("patient")}`,
      d.get("age") && `Age: ${d.get("age")}`,
      d.get("concern") && `Concern: ${d.get("concern")}`,
      d.get("time") && `Preferred time: ${d.get("time")}`,
      d.get("message") && `Message: ${d.get("message")}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });
});

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
