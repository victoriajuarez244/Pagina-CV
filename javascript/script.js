// ===== DATOS EDITABLES =====
const REDES = { GitHub: "https://github.com/victoriajuarez757-dotcom", };
const PROYECTOS = [{
    nombre: "Portfolio personal",
    desc: "Este sitio: diseño responsive, modo oscuro y herramientas interactivas.",
    tec: "HTML, CSS, JavaScript",
    img: "Imagenes/portfolio.svg",
    ver: "#inicio",
    repo: "https://github.com/victoriajuarez757-dotcom?tab=repositories"
}];
const CERTIFICADOS = [
    // { titulo: "", institucion: "", anio: "", url: "" }
];
const SKILLS = {
    "Ofimática": "Excel, Word, PowerPoint",
    "Organización": "Google Workspace",
    "Programación": "HTML, CSS, JavaScript, Python",
    "Bases de datos": "MongoDB",
    "Inteligencia artificial": "Claude IA",
    "Diseño": "Canva"
};
const FLUJOS = {
    "Carga y validación de datos": ["Recibir datos", "Cargar", "Validar", "Corregir", "Guardar"],
    "Organización de información": ["Reunir", "Clasificar", "Nombrar", "Archivar"],
    "Control de errores": ["Detectar", "Registrar", "Corregir", "Verificar"],
    "Funcionamiento de un programa": ["Entrada", "Validación", "Proceso", "Salida"]
};

// ===== PÁGINA =====
const $ = s => document.querySelector(s);
const boton = (url, texto) => url ? `<a class="boton" href="${url}">${texto}</a>` : "";

$("#skills").innerHTML = Object.entries(SKILLS)
    .map(([k, v]) => `<article class="card"><h3>${k}</h3><p>${v}</p></article>`).join("");

$("#cards").innerHTML = PROYECTOS.map(p => `<article class="card">
  <img src="${p.img}" alt="Ilustración de ${p.nombre}"><h3>${p.nombre}</h3><p>${p.desc}</p><small>${p.tec}</small>
  <p>${boton(p.repo, "Ver mis repositorios")}</p></article>`).join("");$("#flujos").innerHTML = Object.entries(FLUJOS).map(([titulo, pasos]) => `<article class="card"><h3>${titulo}</h3>
  <svg viewBox="0 0 220 ${pasos.length * 56}" role="img" aria-label="${pasos.join(", luego ")}">${pasos.map((t, i) => `
  <rect x="10" y="${i * 56 + 2}" width="200" height="34" rx="8" fill="#172B42" stroke="#D6B46A"/>
  <text x="110" y="${i * 56 + 24}" fill="#fff" text-anchor="middle" font-size="13">${t}</text>
  ${i < pasos.length - 1 ? `<text x="110" y="${i * 56 + 52}" fill="#D6B46A" text-anchor="middle">↓</text>` : ""}`).join("")}
  </svg></article>`).join("");

$("#certs").innerHTML = CERTIFICADOS.length
    ? CERTIFICADOS.map(c => `<article class="card"><h3>${c.titulo}</h3><p>${c.institucion} · ${c.anio}</p>${boton(c.url, "Verificar certificado")}</article>`).join("")
    : "<p>Próximamente.</p>";

$("#redes").innerHTML = Object.entries(REDES).filter(([, u]) => u)
    .map(([n, u]) => boton(u, n)).join(" ");

// Tema y menú
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { } };
const leer = k => { try { return localStorage.getItem(k); } catch { return null; } };
const tema = oscuro => {
    document.documentElement.classList.toggle("oscuro", oscuro);
    $("#tema").textContent = oscuro ? "Modo claro" : "Modo oscuro";
};
tema(leer("tema") === "1");
$("#tema").onclick = () => {
    const o = !document.documentElement.classList.contains("oscuro");
    tema(o); guardar("tema", o ? "1" : "0");
};
const menu = abierto => {
    $("#nav").classList.toggle("abierto", abierto);
    $("#menu").setAttribute("aria-expanded", abierto);
};
$("#menu").onclick = () => menu(!$("#nav").classList.contains("abierto"));
$("#nav").onclick = () => menu(false);

// Animación al desplazarse
if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const obs = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) e.target.classList.add("visible");
    }), { threshold: 0.02 });
    document.querySelectorAll("section").forEach(s => obs.observe(s));
}

