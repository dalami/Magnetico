// ─────────────────────────────────────────────────────────────────
// SLIDES: cada entrada puede tener una imagen real (img) o emoji (e).
// Con imagen real:  { img: 'fotos/mascotas-1.jpg', l: 'Perros' }
// Con emoji:        { e: '🐶', bg: '#1a1a2e', l: 'Perros' }
// ─────────────────────────────────────────────────────────────────
const SLIDES = {
  Mascotas: [
    { img: "images/mascotas.jpeg", e: "🐶", bg: "#1a1a2e", l: "Perros" },
    { img: "images/mascotas1.jpeg", e: "🐱", bg: "#1a1a2a", l: "Gatos" },
    {
      img: "images/mascotas2.jpeg",
      e: "🐰",
      bg: "#1e1a2e",
      l: "Tu Mascota",
    },
  ],
  "Bebés & Familia": [
    { img: "images/familia.jpeg", e: "👶", bg: "#1a2e1a", l: "Bebés" },
    { img: "images/bebes2.jpeg", e: "👨‍👩‍👧‍👦", bg: "#1a2a1e", l: "Familias" },
    { img: "images/bebes1.jpeg", e: "🎂", bg: "#1e2a1a", l: "Cumpleaños" },
    { img: "images/bb1.jpg", e: "🎂", bg: "#1e2a1a" },
    { img: "images/bb2.jpg", e: "🎂", bg: "#1e2a1a" },
  ],
  "Famosos & Música": [
    { img: "images/tini.jpg", e: "🎤", bg: "#2e1a1a", l: "Cantantes" },
    { img: "images/musica1.jpeg", e: "🎬", bg: "#2a1a1a", l: "Actores" },
    { img: "", e: "🎸", bg: "#2e1a1e", l: "Bandas" },
  ],
  Religiosos: [
    { img: "images/expedito.png", e: "✝️", bg: "#2e2a1a", l: "Crucifijos" },
    { img: "images/religioso1.jpeg", e: "🙏", bg: "#2a2a1a", l: "Vírgenes" },
    { img: "", e: "☪️", bg: "#2e281a", l: "Santos" },
  ],
  "Frases & Humor": [
    { img: "images/humor.png", e: "😂", bg: "#1a2a2e", l: "Humor" },
    { img: "images/motiv1.png", e: "💬", bg: "#1a282e", l: "Frases" },
    { img: "images/motiv2.png", e: "🔥", bg: "#1e2a2e", l: "Motivación" },
    { img: "images/gracioso1.jpg", e: "🔥", bg: "#1e2a2e" },
    { img: "images/gracioso2.jpg", e: "🔥", bg: "#1e2a2e" },
    { img: "images/gracioso3.jpg", e: "🔥", bg: "#1e2a2e" },
  ],
  Fútbol: [
    { img: "images/messi.jpg", e: "⚽", bg: "#1a1e2e", l: "Equipos" },
    { img: "", e: "🏆", bg: "#1a1c2e", l: "Campeones" },
    { img: "", e: "👕", bg: "#1a202e", l: "Camisetas" },
  ],
  "Bodas & 15 Años": [
    { img: "images/boda.jpeg", e: "💍", bg: "#2e1a2e", l: "Bodas" },
    { img: "images/boda1.jpeg", e: "👗", bg: "#2c1a2e", l: "15 Años" },
    { img: "", e: "🎉", bg: "#2e1a2c", l: "Souvenirs" },
  ],
  "Empresas & Marcas": [
    { img: "images/apple.png", e: "🏢", bg: "#1e2e1a", l: "Logos" },
    { img: "images/marca1.jpeg", e: "📋", bg: "#1c2e1a", l: "Tarjetas" },
    { img: "", e: "🎁", bg: "#1a2e1c", l: "Merchandising" },
  ],
  "Anime & Manga": [
    { img: "images/anime.jpg", e: "🎌", bg: "#2e1a1e", l: "Shonen" },
    { img: "images/anime1.jpeg", e: "⚔️", bg: "#2c1a1e", l: "Acción" },
    { img: "", e: "🌸", bg: "#2e1a20", l: "Romance" },
  ],
  "Viajes & Ciudades": [
    { img: "images/paris.jpg", e: "✈️", bg: "#1a2a2a", l: "Destinos" },
    { img: "images/viajes1.jpeg", e: "🗺️", bg: "#1a282a", l: "Argentina" },
    { img: "images/trip1.jpg", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
    { img: "images/trip2.jpg", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
    { img: "images/trip3.jpg", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
    { img: "images/trip4.jpg", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
    { img: "images/trip5.jpg", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
  ],
  "Gaming & Videojuegos": [
    { img: "images/game.jpg", e: "🎮", bg: "#1a1a2e", l: "Consolas" },
    { img: "images/game1.jpeg", e: "👾", bg: "#1a1a2c", l: "Personajes" },
    { img: "", e: "🕹️", bg: "#1c1a2e", l: "Retro" },
  ],
  "Fotos Personalizadas": [
    { img: "images/personalizado.jpg", e: "📸", bg: "#2a2a1a", l: "Tus fotos" },
    { img: "", e: "🖼️", bg: "#282a1a", l: "Retratos" },
    { img: "", e: "🌈", bg: "#2a2c1a", l: "Collages" },
  ],
};

// ── Galería en modal ──
let lbSlides = [];
let lbIndex = 0;

function buildGallery(titulo) {
  const slides = SLIDES[titulo] || [
    { img: "", e: "🧲", bg: "#222", l: "Imanes" },
    { img: "", e: "✨", bg: "#1a1a1a", l: "Calidad" },
    { img: "", e: "📦", bg: "#1e1e1e", l: "Envíos" },
  ];
  const grid = document.getElementById("modal-gallery");
  grid.innerHTML = "";
  lbSlides = [];

  slides.forEach((s, i) => {
    const savedPhoto = localStorage.getItem(`slide_${titulo}_${i}`);
    const photoSrc = savedPhoto || s.img;

    // Guardar para el lightbox
    lbSlides.push({ src: photoSrc, l: s.l, e: s.e, bg: s.bg, i });

    const thumb = document.createElement("div");
    thumb.className = "gallery-thumb";

    if (photoSrc) {
      const img = document.createElement("img");
      img.src = photoSrc;
      img.alt = s.l;
      thumb.appendChild(img);
    } else {
      const em = document.createElement("div");
      em.className = "thumb-emoji";
      em.style.background = s.bg || "#1a1a1a";
      em.textContent = s.e;
      thumb.appendChild(em);
    }

    const num = document.createElement("span");
    num.className = "thumb-num";
    num.textContent = `#${i + 1}`;
    thumb.appendChild(num);

    const lbl = document.createElement("span");
    lbl.className = "thumb-label";
    lbl.textContent = s.l;
    thumb.appendChild(lbl);

    thumb.onclick = () => abrirLightbox(i);
    grid.appendChild(thumb);
  });
}

// ── Lightbox ──
function abrirLightbox(idx) {
  lbIndex = idx;
  renderLightbox();
  document.getElementById("lightbox").classList.add("open");
}

function cerrarLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + lbSlides.length) % lbSlides.length;
  renderLightbox();
}

function renderLightbox() {
  const s = lbSlides[lbIndex];
  const imgEl = document.getElementById("lb-img");

  if (s.src) {
    imgEl.src = s.src;
    imgEl.style.display = "block";
  } else {
    // Sin foto: mostrar emoji grande sobre fondo
    imgEl.src = "";
    imgEl.style.display = "none";
    // (podríamos mostrar el emoji, pero con la foto vacía simplemente no muestra nada)
  }

  document.getElementById("lb-label").textContent = `#${s.i + 1} — ${s.l}`;
  document.getElementById("lb-counter").textContent =
    `${lbIndex + 1} de ${lbSlides.length}`;

  // Dots
  const dotsEl = document.getElementById("lb-dots");
  dotsEl.innerHTML = "";
  lbSlides.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "lb-dot" + (i === lbIndex ? " active" : "");
    d.onclick = () => {
      lbIndex = i;
      renderLightbox();
    };
    dotsEl.appendChild(d);
  });
}

// Swipe en lightbox
let lbTouchX = 0;
document.getElementById("lightbox").addEventListener("touchstart", (e) => {
  lbTouchX = e.touches[0].clientX;
});
document.getElementById("lightbox").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - lbTouchX;
  if (Math.abs(dx) > 40) lbNav(dx < 0 ? 1 : -1);
});
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target === document.getElementById("lightbox")) cerrarLightbox();
});

// ── Filter ──
function filtrar(cat, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".card").forEach((c) => {
    if (cat === "todos" || c.dataset.cat === cat) {
      c.style.display = "";
      c.style.animation = "fadeUp 0.4s ease both";
    } else {
      c.style.display = "none";
    }
  });
}

// ── Modal ──
function abrirModal(titulo, emoji, desc) {
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-desc").textContent = desc;
  buildGallery(titulo);
  document.getElementById("modal").classList.add("open");
}
function cerrarModal(e) {
  if (!e || e.target === document.getElementById("modal")) {
    document.getElementById("modal").classList.remove("open");
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cerrarLightbox();
    cerrarModal();
  }
});

// ── Scroll top ──
window.addEventListener("scroll", () => {
  document
    .getElementById("scrollTop")
    .classList.toggle("visible", window.scrollY > 400);
});
function togglePromo() {
    const content = document.getElementById('promoContent');
    
    // Verificamos el estado real actual de manera segura
    if (!content.style.display || content.style.display === 'none') {
        content.style.display = 'block';
    } else {
        content.style.display = 'none';
    }
}

// Auto-abrir a los 3 segundos para llamar la atención
window.addEventListener('load', () => {
    setTimeout(() => {
        const content = document.getElementById('promoContent');
        if (content && content.style.display !== 'block') {
            content.style.display = 'block';
        }
    }, 3000);
});