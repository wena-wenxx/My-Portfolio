/* ===== EDIT YOUR CONTENT HERE ===== */
const EMAIL = "your.email@gmail.com"; // change this to your real email

const roles = ["Virtual Assistant", "Digital Content Creator", "Multimedia Editor", "Frontend Developer", "AI Enthusiast"];

const skillsVA = [["Administrative Support", 92], ["Data Entry & Organization", 94], ["Communication", 91], ["Online Research", 90], ["Time Management", 93]];
const skillsTech = [["Digital Content Creation", 90], ["Image & Multimedia Editing", 88], ["AI-Assisted Editing", 87], ["Frontend Development", 86], ["GHL Basics & Automations", 78]];

const certs = [
  ["Microsoft AI Course (Azure AI Fundamentals)", "TESDA • July 2025"],
  ["Introduction to SQL", "SoloLearn • February 2025"],
  ["Developing Sites for the Web", "IBM SkillsBuild"],
  ["Web Development Basics", "IBM SkillsBuild"],
  ["Introduction to HTML and CSS", "IBM SkillsBuild"],
  ["Introduction to HTML", "SoloLearn"],
  ["Introduction to CSS", "SoloLearn"],
  ["Introduction to JavaScript", "SoloLearn"]
];

// To add a project, copy one line and change the text. link can be "" if you have none.
const projects = [
  { name: "SAFE-T Alert System", desc: "Write a short description of what this project does and what you built.", tags: ["HTML", "CSS", "JavaScript"], link: "https://github.com/wena-wenxx" }
];

const galleryCount = 17; // images ss2.png ... ss18.png
/* ================================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Build sections from data
const bars = (id, list) => $(id).innerHTML = list.map(([n, v]) =>
  `<div class="bar" style="--w:${v}%"><b><span>${n}</span><span>${v}%</span></b><i></i></div>`).join("");
bars("#bars-va", skillsVA); bars("#bars-tech", skillsTech);

$("#certs").innerHTML = certs.map(([n, s]) =>
  `<article class="card cert reveal"><b>✓</b><div><h3>${n}</h3><p>${s}</p></div></article>`).join("");

$("#project-list").innerHTML = projects.map(p =>
  `<article class="card reveal"><small>Project</small><h3>${p.name}</h3><p>${p.desc}</p>
   <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
   ${p.link ? `<p><a href="${p.link}" target="_blank" rel="noopener">View project</a></p>` : ""}</article>`).join("");

$("#gallery-grid").innerHTML = Array.from({ length: galleryCount }, (_, i) =>
  `<img class="reveal" loading="lazy" src="ss${i + 2}.png" alt="Creative edit ${i + 1}">`).join("");

// Typewriter
let r = 0, c = 0, del = false;
(function type() {
  const word = roles[r];
  $("#typed").textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 40 : 80);
})();

// Scroll reveal, skill bars and counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.classList.contains("bar")) e.target.classList.add("go");
  $$("[data-count]", e.target).forEach(n => {
    const end = +n.dataset.count; let v = 0;
    const t = setInterval(() => { n.textContent = ++v; if (v >= end) clearInterval(t); }, 1000 / end + 30);
  });
  io.unobserve(e.target);
}), { threshold: .15 });
$$(".reveal, .bar").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });

// Progress bar, back-to-top, active link
const secs = $$("main section[id]"), links = $$(".links a");
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  $("#top").classList.toggle("show", h.scrollTop > 600);
  const cur = secs.filter(s => s.getBoundingClientRect().top < 120).pop();
  links.forEach(a => a.classList.toggle("on", cur && a.getAttribute("href") === "#" + cur.id));
}, { passive: true });
$("#top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Mobile menu
const burger = $(".burger"), menu = $(".links");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
links.forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// Lightbox
const lb = $("#lightbox");
$("#gallery-grid").addEventListener("click", e => {
  if (e.target.tagName !== "IMG") return;
  $("img", lb).src = e.target.src; lb.hidden = false;
});
lb.onclick = () => lb.hidden = true;
addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

// Contact form opens the visitor's email app
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, body = `${f.msg.value}\n\nFrom: ${f.name.value} (${f.email.value})`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + f.name.value)}&body=${encodeURIComponent(body)}`;
  $("#note").textContent = "Opening your email app...";
  f.reset();
});
