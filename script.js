const ADMIN_WA = "6285139472830";

const requestForm = document.getElementById("requestForm");
const statusForm = document.getElementById("statusForm");
const formMessage = document.getElementById("formMessage");

function openWhatsApp(message) {
  const url = `https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!requestForm.reportValidity()) return;

  const name = document.getElementById("customerName").value.trim();
  const title = document.getElementById("filmTitle").value.trim();
  const detail = document.getElementById("filmCode").value.trim();
  const adultConfirmed = document.getElementById("adultConfirm").checked;

  if (!adultConfirmed) return;

  const message = [
    "Halo admin GDRIVE FILM, saya ingin mengajukan request tayangan.",
    "",
    `Nama/username: ${name}`,
    `Judul: ${title}`,
    `Kode/detail tambahan: ${detail || "-"}`,
    "",
    "Saya mengonfirmasi berusia minimal 18 tahun. Mohon cek ketersediaan dan kelayakan distribusinya."
  ].join("\n");

  formMessage.textContent = "WhatsApp sedang dibuka. Tekan tombol kirim di WhatsApp untuk meneruskan request.";
  openWhatsApp(message);
});

statusForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!statusForm.reportValidity()) return;

  const code = document.getElementById("requestCode").value.trim();
  const message = [
    "Halo admin GDRIVE FILM, saya ingin menanyakan status request.",
    "",
    `Kode request: ${code}`,
    "",
    "Mohon informasikan perkembangan request saya. Terima kasih."
  ].join("\n");

  openWhatsApp(message);
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
