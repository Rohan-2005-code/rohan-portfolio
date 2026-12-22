/* ==========================================================================
   EDIT ME - settings and project data
   ========================================================================== */
const CONFIG = {
  careerStart: { year: 2025, month: 6 },          // first role: June 2025
  roles: ["Frontend Developer", "React.js Developer", "Full Stack Developer", "Website Developer"]
};

/* To add a project, copy one block. Fields:
   id    - used for the screenshot file: assets/images/projects/<id>.jpg
   url   - leave "" until you have the real address (no button is shown)
   tech  - only list what you really used on that site, e.g. ["HTML", "CSS"]
   image - optional manual screenshot path; tools/capture-screenshots.mjs fills these automatically */
const PROJECTS = [
  { id: "abdar-foods", name: "Abdar Foods", url: "https://abdarfoods.com/", tech: [], image: "",
    description: "A business website I develop and maintain as part of my client work at IT Planet Software Solution." },
  { id: "atoz-solutions", name: "AtoZ Solutions", url: "https://atozsolutions.co.in/", tech: [], image: "",
    description: "Website for a Pune company that distributes body composition analyzers and fitness equipment across India." },
  { id: "astral", name: "Astral Ltd.", url: "https://www.astralltd.com/", tech: [], image: "",
    description: "Corporate website of Astral, an Indian building-materials company known for its piping systems." },
  { id: "shree-sp-industries", name: "Shree SP Industries", url: "https://shreespeindustries.com/", tech: [], image: "",
    description: "A business website I develop and maintain as part of my client work at IT Planet Software Solution." },
  { id: "synergy-engineering", name: "Synergy Engineering", url: "https://www.synergyengg.com/", tech: [], image: "",
    description: "Website for a Navi Mumbai supplier of machine elements, levelling components, pneumatics and hygienic solutions." },
  { id: "luxe-smiles", name: "Luxe Smiles", url: "https://luxesmiles.in/", tech: [], image: "",
    description: "Website for a Mumbai dental studio, presenting treatments from orthodontics and implants to child dentistry." },
  { id: "helen-ogrady", name: "Helen O'Grady", url: "", tech: [], image: "",
    description: "A client website I develop and maintain as part of my work at IT Planet Software Solution." }
];

/* ========================================================================== */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const svg = (name, line) => `<svg class="icon${line ? " line" : ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Page loader */
  const hideLoader = () => $(".loader").classList.add("done");
  if (document.readyState === "complete") hideLoader(); else addEventListener("load", hideLoader);

  /* Project cards and client links */
  const shots = window.SCREENSHOTS || [];
  $("#project-list").innerHTML = PROJECTS.map(p => {
    const domain = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : "Link to be added";
    const src = p.image || (shots.includes(p.id) ? `assets/images/projects/${p.id}.jpg` : "");
    const view = src
      ? `<img src="${esc(src)}" alt="Screenshot of the ${esc(p.name)} website" loading="lazy" width="1280" height="800">`
      : `<div class="cover" aria-hidden="true"><b>${esc(p.name)}</b></div>`;
    const tech = p.tech.length ? `<ul class="tags" aria-label="Technologies">${p.tech.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
    const action = p.url
      ? `<a class="btn btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Live website ${svg("external", true)}<span class="sr-only">: ${esc(p.name)} (opens in a new tab)</span></a>`
      : `<span class="pending">Live link coming soon</span>`;
    return `<article class="project card glow reveal" id="project-${p.id}">
      <div class="shot"><div class="shot-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(domain)}</span></div><div class="shot-view">${view}</div></div>
      <div class="project-body"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${tech}${action}</div>
    </article>`;
  }).join("");

  $("#client-list").innerHTML = PROJECTS.map(p => p.url
    ? `<li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)} ${svg("external", true)}</a></li>`
    : `<li><a href="#project-${p.id}">${esc(p.name)} ${svg("arrow-down", true)}</a></li>`).join("");

  /* Statistics, calculated from the data so they stay accurate */
  const now = new Date();
  const months = (now.getFullYear() - CONFIG.careerStart.year) * 12 + now.getMonth() + 1 - CONFIG.careerStart.month;
  $("#stat-years").textContent = months >= 12 ? `${Math.floor(months / 12)}+` : `${months}`;
  $("#stat-unit").textContent = months >= 12 ? "Year" : "Months";
  $("#stat-sites").textContent = PROJECTS.length;

  /* Typing animation */
  const typed = $("#typed");
  if (!reduceMotion) {
    let role = 0, len = CONFIG.roles[0].length, deleting = true;
    const tick = () => {
      const word = CONFIG.roles[role];
      len += deleting ? -1 : 1;
      typed.textContent = word.slice(0, len);
      let wait = deleting ? 40 : 80;
      if (!deleting && len === word.length) { deleting = true; wait = 1700; }
      else if (deleting && len === 0) { deleting = false; role = (role + 1) % CONFIG.roles.length; wait = 250; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 1800);
  }

  /* Live viewport size on the hero frame */
  const dim = $("#dim");
  const showSize = () => { dim.textContent = `${innerWidth} × ${innerHeight} px`; };
  showSize(); addEventListener("resize", showSize);

  /* Mobile menu */
  const nav = $(".nav"), burger = $(".burger");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    burger.innerHTML = svg(open ? "x" : "menu", true);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$(".menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });
  addEventListener("click", e => { if (nav.classList.contains("open") && !e.composedPath().includes(nav)) setMenu(false); });

  /* Navbar state, active section, back to top */
  const links = $$(".menu a.link"), sections = links.map(a => $(a.getAttribute("href"))), toTop = $(".to-top");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 10);
    toTop.classList.toggle("show", scrollY > 600);
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = i; });
    if (atBottom) current = sections.length - 1;
    links.forEach((a, i) => {
      a.classList.toggle("active", i === current);
      if (i === current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* Scroll reveal */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08 });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("in"));

  /* Cursor glow (mouse users only) */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
    const glow = $(".cursor-glow");
    addEventListener("pointermove", e => { glow.style.opacity = 1; glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { glow.style.opacity = 0; });
  }

})();
