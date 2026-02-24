// ── Carousel state ──
let carouselIndex = 0;
let carouselSlides = 0;

// ─────────────────────────────────────────────────────────────────
// SLIDES: cada entrada puede tener una imagen real (img) o emoji (e).
//
// Con imagen real:  { img: 'fotos/mascotas-1.jpg', l: 'Perros' }
// Con emoji:        { e: '🐶', bg: '#1a1a2e', l: 'Perros' }
//
// Reemplazá `img` con la ruta o URL de tu foto y listo.
// ─────────────────────────────────────────────────────────────────
const SLIDES = {
  Mascotas: [
    { img: "", e: "🐶", bg: "#1a1a2e", l: "Perros" },
    { img: "", e: "🐱", bg: "#1a1a2a", l: "Gatos" },
    { img: "", e: "🐰", bg: "#1e1a2e", l: "Conejos & más" },
  ],
  "Bebés & Familia": [
    { img: "", e: "👶", bg: "#1a2e1a", l: "Bebés" },
    { img: "", e: "👨‍👩‍👧‍👦", bg: "#1a2a1e", l: "Familias" },
    { img: "", e: "🎂", bg: "#1e2a1a", l: "Cumpleaños" },
  ],
  "Famosos & Música": [
    { img: "", e: "🎤", bg: "#2e1a1a", l: "Cantantes" },
    { img: "", e: "🎬", bg: "#2a1a1a", l: "Actores" },
    { img: "", e: "🎸", bg: "#2e1a1e", l: "Bandas" },
  ],
  Religiosos: [
    {
      img: "images/expedito.png",
      e: "✝️",
      bg: "#2e2a1a",
      l: "Crucifijos",
      pos: "top",
    },
    { img: "", e: "🙏", bg: "#2a2a1a", l: "Vírgenes" },
    { img: "", e: "☪️", bg: "#2e281a", l: "Santos" },
  ],
  "Frases & Humor": [
    { img: "", e: "😂", bg: "#1a2a2e", l: "Humor" },
    { img: "", e: "💬", bg: "#1a282e", l: "Frases" },
    { img: "", e: "🔥", bg: "#1e2a2e", l: "Motivación" },
  ],
  Fútbol: [
    { img: "", e: "⚽", bg: "#1a1e2e", l: "Equipos" },
    { img: "", e: "🏆", bg: "#1a1c2e", l: "Campeones" },
    { img: "", e: "👕", bg: "#1a202e", l: "Camisetas" },
  ],
  "Bodas & 15 Años": [
    { img: "", e: "💍", bg: "#2e1a2e", l: "Bodas" },
    { img: "", e: "👗", bg: "#2c1a2e", l: "15 Años" },
    { img: "", e: "🎉", bg: "#2e1a2c", l: "Souvenirs" },
  ],
  "Empresas & Marcas": [
    { img: "", e: "🏢", bg: "#1e2e1a", l: "Logos" },
    { img: "", e: "📋", bg: "#1c2e1a", l: "Tarjetas" },
    { img: "", e: "🎁", bg: "#1a2e1c", l: "Merchandising" },
  ],
  "Anime & Manga": [
    { img: "", e: "🎌", bg: "#2e1a1e", l: "Shonen" },
    { img: "", e: "⚔️", bg: "#2c1a1e", l: "Acción" },
    { img: "", e: "🌸", bg: "#2e1a20", l: "Romance" },
  ],
  "Viajes & Ciudades": [
    { img: "", e: "✈️", bg: "#1a2a2a", l: "Destinos" },
    { img: "", e: "🗺️", bg: "#1a282a", l: "Argentina" },
    { img: "", e: "🌍", bg: "#1a2c2c", l: "El mundo" },
  ],
  "Gaming & Videojuegos": [
    { img: "", e: "🎮", bg: "#1a1a2e", l: "Consolas" },
    { img: "", e: "👾", bg: "#1a1a2c", l: "Personajes" },
    { img: "", e: "🕹️", bg: "#1c1a2e", l: "Retro" },
  ],
  "Fotos Personalizadas": [
    { img: "", e: "📸", bg: "#2a2a1a", l: "Tus fotos" },
    { img: "", e: "🖼️", bg: "#282a1a", l: "Retratos" },
    { img: "", e: "🌈", bg: "#2a2c1a", l: "Collages" },
  ],
};

function buildCarousel(titulo) {
  const slides = SLIDES[titulo] || [
    { img: "", e: "🧲", bg: "#222", l: "Imanes" },
    { img: "", e: "✨", bg: "#1a1a1a", l: "Calidad" },
    { img: "", e: "📦", bg: "#1e1e1e", l: "Envíos" },
  ];
  const track = document.getElementById("carousel-track");
  const dots = document.getElementById("carousel-dots");
  track.innerHTML = "";
  dots.innerHTML = "";
  carouselSlides = slides.length;
  carouselIndex = 0;

  slides.forEach((s, i) => {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";

    if (s.img) {
      // ── Foto real ──
      slide.style.background = "#111";
      const imgEl = document.createElement("img");
      imgEl.src = s.img;
      imgEl.alt = s.l;
      imgEl.style.cssText = `width:100%;height:100%;object-fit:cover;position:absolute;inset:0;object-position:${s.pos || "center"};`;
      slide.appendChild(imgEl);
    } else {
      // ── Placeholder emoji mientras no hay foto ──
      slide.style.background = s.bg || "#1a1a1a";
      slide.style.fontSize = "5.5rem";
      slide.textContent = s.e;
    }

    // Label siempre visible
    const label = document.createElement("span");
    label.className = "slide-label";
    label.textContent = s.l;
    slide.appendChild(label);

    track.appendChild(slide);

    const dot = document.createElement("div");
    dot.className = "c-dot" + (i === 0 ? " active" : "");
    dot.onclick = () => goToSlide(i);
    dots.appendChild(dot);
  });
  updateCarouselUI();
}

function updateCarouselUI() {
  document.getElementById("carousel-track").style.transform =
    `translateX(-${carouselIndex * 100}%)`;
  document
    .querySelectorAll(".c-dot")
    .forEach((d, i) => d.classList.toggle("active", i === carouselIndex));
}

function moverCarousel(dir) {
  carouselIndex = (carouselIndex + dir + carouselSlides) % carouselSlides;
  updateCarouselUI();
}

function goToSlide(i) {
  carouselIndex = i;
  updateCarouselUI();
}

// Swipe support
let touchStartX = 0;
document
  .getElementById("modal-carousel")
  .addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  });
document.getElementById("modal-carousel").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) moverCarousel(dx < 0 ? 1 : -1);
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
  buildCarousel(titulo);
  document.getElementById("modal").classList.add("open");
}
function cerrarModal(e) {
  if (!e || e.target === document.getElementById("modal")) {
    document.getElementById("modal").classList.remove("open");
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});

// ── Scroll top ──
window.addEventListener("scroll", () => {
  document
    .getElementById("scrollTop")
    .classList.toggle("visible", window.scrollY > 400);
});
