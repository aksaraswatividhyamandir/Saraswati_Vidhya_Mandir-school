document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());
const form = document.getElementById("admissionForm");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const message = document.getElementById("formMessage");
  message.textContent = `Enquiry preview ready for ${data.student}, applying for ${data.class}. This demo has not sent or stored your information.`;
  message.classList.add("visible");
});