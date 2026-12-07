// Small popup used while the installers, privacy page and contact details are not ready yet.
// Edit the text below, or remove a button's data-* attribute once it links somewhere real.
const messages = {
  macOS: ["The Mac version is almost here", "We're putting the finishing touches on All In Vegas for macOS. Check back soon."],
  Windows: ["The Windows version is almost here", "We're putting the finishing touches on All In Vegas for Windows. Check back soon."],
  privacy: ["Privacy", "Our privacy policy is on its way."],
  contact: ["Get in touch", "Contact details are coming soon."],
};

const dialog = document.querySelector("dialog");
const title = document.getElementById("dialog-title");
const text = document.getElementById("dialog-text");

document.querySelectorAll("[data-platform], [data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const [heading, body] = messages[button.dataset.platform || button.dataset.dialog];
    title.textContent = heading;
    text.textContent = body;
    dialog.showModal();
  });
});
