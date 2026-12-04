const menu = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menu?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();
const copyButton = document.querySelector(".copy-command");
const installCommand = "pip install https://github.com/sm408/sclpl-api/releases/download/v1.0.2/sclpl-1.0.2-py3-none-any.whl";
copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(installCommand);
    copyButton.textContent = "COPIED ✓";
    setTimeout(() => copyButton.textContent = "COPY ↗", 1600);
  } catch {
    copyButton.textContent = "COPY BLOCK ABOVE";
  }
});