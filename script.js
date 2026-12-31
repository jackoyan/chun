// Ano automático no rodapé
document.getElementById("anoAtual").textContent = new Date().getFullYear();

// Clique na logo sempre rola suavemente para o topo da página
const brandLink = document.querySelector(".brand");
if (brandLink) {
  brandLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "#topo");
  });
}

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Abas de categorias de pratos em destaque
const tabButtons = document.querySelectorAll(".tab-btn");
const menuGrids = document.querySelectorAll(".menu-grid");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    menuGrids.forEach((grid) => grid.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) activePanel.classList.add("active");
  });
});

// Gerador de QR Code automático para o PDF do cardápio (ideal para imprimir nas mesas)
const qrToggleBtn = document.getElementById("qrToggleBtn");
const qrDrawer = document.getElementById("qrDrawer");
const qrImage = document.getElementById("qrImage");
const qrUrlText = document.getElementById("qrUrlText");

if (qrToggleBtn && qrDrawer && qrImage && qrUrlText) {
  qrToggleBtn.addEventListener("click", () => {
    const willShow = qrDrawer.hasAttribute("hidden");
    if (willShow) {
      const pdfUrl = new URL("cardapio.pdf", window.location.href).href;
      qrUrlText.textContent = pdfUrl;
      qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(pdfUrl)}`;
      qrDrawer.removeAttribute("hidden");
    } else {
      qrDrawer.setAttribute("hidden", "");
    }
  });
}
