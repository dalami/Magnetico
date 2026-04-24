// ─────────────────────────────────────────────────────────────────
// SLIDES: cada entrada puede tener una imagen real (img) o emoji (e).
// Con imagen real:  { img: 'fotos/mascotas-1.jpg', l: 'Perros' }
// Con emoji:        { e: '🐶', bg: '#1a1a2e', l: 'Perros' }
// ─────────────────────────────────────────────────────────────────
const SLIDES = {
  Mascotas: [
    { img: "images/mascotas.jpeg", e: "🐶", bg: "#1a1a2e", l: "Perros" },
    { img: "images/mascotas1.jpeg", e: "🐱", bg: "#1a1a2a", l: "Gatos" },
    { img: "images/mascotas2.jpeg", e: "🐰", bg: "#1e1a2e", l: "Tu Mascota" },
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

// ─────────────────────────────────────────────────────────────────
// CONTADOR DE VISITAS — Solo visible con Ctrl + Shift + V
// Registra cada visita nueva (1 por sesión, no por recarga)
// ─────────────────────────────────────────────────────────────────
(function () {
  const KEY_TOTAL   = "mf_visitas_total";
  const KEY_HOY     = "mf_visitas_hoy";
  const KEY_FECHA   = "mf_visitas_fecha";
  const KEY_SESION  = "mf_sesion_activa"; // sessionStorage → se borra al cerrar pestaña

  // Solo cuenta si es una sesión nueva (no si el usuario recarga)
  if (!sessionStorage.getItem(KEY_SESION)) {
    sessionStorage.setItem(KEY_SESION, "1");

    const total = parseInt(localStorage.getItem(KEY_TOTAL) || "0") + 1;
    localStorage.setItem(KEY_TOTAL, total);

    const hoy = new Date().toLocaleDateString("es-AR");
    const fechaGuardada = localStorage.getItem(KEY_FECHA);

    let visitasHoy = parseInt(localStorage.getItem(KEY_HOY) || "0");
    if (fechaGuardada !== hoy) {
      visitasHoy = 0; // nuevo día → resetear contador diario
    }
    visitasHoy++;
    localStorage.setItem(KEY_HOY, visitasHoy);
    localStorage.setItem(KEY_FECHA, hoy);
  }

  // ── Panel secreto ──
  function mostrarContador() {
    const total      = localStorage.getItem(KEY_TOTAL) || "0";
    const hoy        = localStorage.getItem(KEY_HOY)   || "0";
    const fecha      = localStorage.getItem(KEY_FECHA) || "—";

    // Evitar doble panel
    if (document.getElementById("__mf_panel")) {
      document.getElementById("__mf_panel").remove();
      return;
    }

    const panel = document.createElement("div");
    panel.id = "__mf_panel";
    panel.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 99999;
      background: rgba(30, 10, 20, 0.97);
      border: 2px solid #c85b8a;
      border-radius: 20px;
      padding: 2rem 2.5rem;
      color: #fff;
      font-family: 'DM Sans', sans-serif;
      text-align: center;
      min-width: 280px;
      box-shadow: 0 20px 60px rgba(200,91,138,0.4);
      backdrop-filter: blur(10px);
    `;

    panel.innerHTML = `
      <div style="font-size:2rem;margin-bottom:0.5rem;">🧲</div>
      <div style="font-family:'Bebas Neue',sans-serif;font-size:1.6rem;color:#c85b8a;letter-spacing:2px;margin-bottom:1.2rem;">PANEL DE VISITAS</div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1.5rem;">
        <div style="background:rgba(200,91,138,0.15);border-radius:10px;padding:0.75rem 1rem;">
          <div style="font-size:0.7rem;color:#b8839d;letter-spacing:2px;text-transform:uppercase;">Total histórico</div>
          <div style="font-size:2.5rem;font-family:'Bebas Neue',sans-serif;color:#f2a7c3;line-height:1.2;">${total}</div>
        </div>
        <div style="background:rgba(200,91,138,0.1);border-radius:10px;padding:0.75rem 1rem;">
          <div style="font-size:0.7rem;color:#b8839d;letter-spacing:2px;text-transform:uppercase;">Hoy (${fecha})</div>
          <div style="font-size:2.5rem;font-family:'Bebas Neue',sans-serif;color:#f2a7c3;line-height:1.2;">${hoy}</div>
        </div>
      </div>
      <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap;">
        <button onclick="document.getElementById('__mf_panel').remove()"
          style="padding:8px 20px;background:#c85b8a;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;font-size:0.85rem;">
          Cerrar
        </button>
        <button id="__mf_reset"
          style="padding:8px 20px;background:transparent;color:#b8839d;border:1px solid #b8839d;border-radius:8px;cursor:pointer;font-weight:600;font-size:0.85rem;">
          Resetear
        </button>
      </div>
      <div style="margin-top:1rem;font-size:0.7rem;color:#7a4560;">Ctrl + Shift + V para abrir / cerrar</div>
    `;

    document.body.appendChild(panel);

    document.getElementById("__mf_reset").addEventListener("click", () => {
      if (confirm("¿Resetear todos los contadores?")) {
        localStorage.removeItem(KEY_TOTAL);
        localStorage.removeItem(KEY_HOY);
        localStorage.removeItem(KEY_FECHA);
        panel.remove();
      }
    });

    // Cerrar clickeando fuera del panel
    setTimeout(() => {
      document.addEventListener("click", function cerrarFuera(e) {
        if (!panel.contains(e.target)) {
          panel.remove();
          document.removeEventListener("click", cerrarFuera);
        }
      });
    }, 100);
  }

  // Escuchar Ctrl + Shift + V
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === "V") {
      e.preventDefault();
      mostrarContador();
    }
  });

  // En móvil: toque en el footer 5 veces seguidas
  let tapCount = 0;
  let tapTimer = null;
  document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector("footer");
    if (footer) {
      footer.addEventListener("click", () => {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { tapCount = 0; }, 1500);
        if (tapCount >= 5) {
          tapCount = 0;
          mostrarContador();
        }
      });
    }
  });
})();

// ─────────────────────────────────────────────────────────────────
// GALERÍA Y LIGHTBOX
// ─────────────────────────────────────────────────────────────────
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
    const photoSrc = s.img;
    lbSlides.push({ src: photoSrc, l: s.l, e: s.e, bg: s.bg, i });

    const thumb = document.createElement("div");
    thumb.className = "gallery-thumb";

    if (photoSrc) {
      const img = document.createElement("img");
      img.src = photoSrc;
      img.alt = s.l || "";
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

    if (s.l) {
      const lbl = document.createElement("span");
      lbl.className = "thumb-label";
      lbl.textContent = s.l;
      thumb.appendChild(lbl);
    }

    thumb.onclick = () => abrirLightbox(i);
    grid.appendChild(thumb);
  });
}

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
    imgEl.src = "";
    imgEl.style.display = "none";
  }

  document.getElementById("lb-label").textContent = `#${s.i + 1} — ${s.l || ""}`;
  document.getElementById("lb-counter").textContent = `${lbIndex + 1} de ${lbSlides.length}`;

  const dotsEl = document.getElementById("lb-dots");
  dotsEl.innerHTML = "";
  lbSlides.forEach((_, i) => {
    const d = document.createElement("div");
    d.className = "lb-dot" + (i === lbIndex ? " active" : "");
    d.onclick = () => { lbIndex = i; renderLightbox(); };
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

// ─── Filter ───
function filtrar(cat, btn) {
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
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

// ─── Modal ───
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

// ─── Scroll top ───
window.addEventListener("scroll", () => {
  document.getElementById("scrollTop").classList.toggle("visible", window.scrollY > 400);
});

// ─── Promo flotante ───
function togglePromo() {
  const content = document.getElementById("promoContent");
  if (!content.style.display || content.style.display === "none") {
    content.style.display = "block";
  } else {
    content.style.display = "none";
  }
}

//window.addEventListener("load", () => {
 // setTimeout(() => {
   // const content = document.getElementById("promoContent");
    //if (content && content.style.display !== "block") {
      //content.style.display = "block";
   // }
  //}, 3000);
//});

document.addEventListener('DOMContentLoaded', () => {
  const btnWa = document.getElementById('btnWhatsAppPromo');
  if (btnWa) {
    btnWa.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      const url = this.getAttribute('href');
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
});