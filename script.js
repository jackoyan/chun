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

// Mapa interativo estilizado (Leaflet + CartoDB Retina) — R. João Cachoeira, 1413
const mapEl = document.getElementById("chunMap");
if (mapEl && typeof L !== "undefined") {
  const chunCoords = [-23.5924828, -46.6753425];

  const map = L.map("chunMap", {
    center: chunCoords,
    zoom: 16,
    scrollWheelZoom: false, // ativa ao clicar no mapa para não atrapalhar a rolagem da página
    zoomControl: true,
  });

  // Ativa zoom na rodinha do mouse quando o usuário clica no mapa
  map.on("click", () => map.scrollWheelZoom.enable());
  map.on("mouseout", () => map.scrollWheelZoom.disable());

  const tileOptions = {
    maxZoom: 20,
    subdomains: "abcd",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
  };

  const darkTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    tileOptions
  );
  const lightTiles = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    tileOptions
  );

  let isDarkTheme = true;
  darkTiles.addTo(map);

  // Pino customizado com o selo 春 do Chun
  const chunIcon = L.divIcon({
    className: "chun-pin-wrapper",
    html: '<div class="chun-pin"><span>春</span></div>',
    iconSize: [46, 46],
    iconAnchor: [23, 44],
    popupAnchor: [0, -42],
  });

  const marker = L.marker(chunCoords, { icon: chunIcon }).addTo(map);
  marker
    .bindPopup(
      '<div class="map-popup-title">CHUN 春 &mdash; Cozinha Chinesa &amp; Lámen</div>' +
      '<div class="map-popup-addr">R. João Cachoeira, 1413 &bull; Vila Nova Conceição</div>'
    )
    .openPopup();

  // Botão para voltar ao restaurante após andar pelo mapa
  const recenterBtn = document.getElementById("recenterMapBtn");
  if (recenterBtn) {
    recenterBtn.addEventListener("click", () => {
      map.flyTo(chunCoords, 16, { duration: 0.8 });
      marker.openPopup();
    });
  }

  // Botão para alternar entre Mapa Escuro (padrão) e Mapa Claro (Voyager colorido)
  const toggleThemeBtn = document.getElementById("toggleMapThemeBtn");
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener("click", () => {
      if (isDarkTheme) {
        map.removeLayer(darkTiles);
        lightTiles.addTo(map);
        toggleThemeBtn.textContent = "Mapa Escuro";
      } else {
        map.removeLayer(lightTiles);
        darkTiles.addTo(map);
        toggleThemeBtn.textContent = "Mapa Claro";
      }
      isDarkTheme = !isDarkTheme;
    });
  }
}
