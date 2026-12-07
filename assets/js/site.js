/* ==========================================================================
   LIVENS ENGINEER — SITE ENGINE
   --------------------------------------------------------------------------
   Builds the shared sidebar, footer and page content from data.js.
   You normally do not need to edit this file unless you want to change
   how the website behaves.
   ========================================================================== */

document.documentElement.classList.add("js");

const BASE = document.body.hasAttribute("data-base") ? document.body.getAttribute("data-base") : ".";
const PAGE = document.body.getAttribute("data-page") || "";

/* ------------------------------ tiny helpers ----------------------------- */

function asset(path) {
  if (!path) return "";
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  return BASE + "/" + path.replace(/^\.?\//, "");
}

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });
}

function projectUrl(project) {
  return asset("projects/project.html") + "?id=" + encodeURIComponent(project.id);
}

function pageUrl(href) {
  return asset(href);
}

function icon(name, size) {
  const paths = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2.8-2.8 2.6-2z"/>',
    badge: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13 7 22l5-3 5 3-1.5-9"/>',
    cube: '<path d="M12 2 21 7v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1-2-2z"/><path d="M4 17h16"/>',
    growth: '<path d="M3 20V4M3 20h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.8 2.2c-.8.5-1.3 1-1.3 2V14"/><circle cx="12" cy="17.5" r=".9" fill="currentColor" stroke="none"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6H5V6h6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/>',
    github: '<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.7 2.7 5.7 3 5.7 3a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.4c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 9v5"/><circle cx="12" cy="17.5" r=".9" fill="currentColor" stroke="none"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    doc: '<path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
    wave: '<path d="M2 12c2 0 2-6 4-6s2 12 4 12 2-9 4-9 2 6 4 6 2-3 4-3"/>',
    spark: '<path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>'
  };
  const dimension = size || 18;
  return '<svg class="icon" width="' + dimension + '" height="' + dimension + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths.circle) + "</svg>";
}

function tagList(items, className) {
  if (!items || !items.length) return "";
  return '<ul class="tag-list ' + (className || "") + '">' + items.map(function (item) {
    return "<li>" + esc(item) + "</li>";
  }).join("") + "</ul>";
}

function bulletList(items, className) {
  if (!items || !items.length) return "";
  return '<ul class="bullet-list ' + (className || "") + '">' + items.map(function (item) {
    return "<li>" + esc(item) + "</li>";
  }).join("") + "</ul>";
}

function progressMarkup(percent, label, extraClass) {
  const safe = Math.max(0, Math.min(100, Math.round(percent)));
  return '<div class="progress ' + (extraClass || "") + '">' +
    '<div class="progress__head"><span>' + esc(label || "Project progress") + "</span><strong>" + safe + "%</strong></div>" +
    '<div class="progress__track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + safe + '" aria-label="' + esc(label || "Project progress") + '"><span style="width:' + safe + '%"></span></div>' +
    "</div>";
}

function statusLabel(status) {
  return status === "finished" ? "Finished" : "Ongoing";
}

function getProgress(project) {
  if (!project.tasks || !project.tasks.length) return project.status === "finished" ? 100 : 0;
  const done = project.tasks.filter(function (task) { return task.status === "done"; }).length;
  return Math.round((done / project.tasks.length) * 100);
}

function taskStats(project) {
  const stats = { done: 0, ongoing: 0, pending: 0 };
  (project.tasks || []).forEach(function (task) {
    if (stats[task.status] != null) stats[task.status] += 1;
  });
  return stats;
}

/* ------------------------------ shared shell ----------------------------- */

function isActiveMain(item) {
  const map = {
    home: "index.html",
    skills: "skills/index.html",
    certifications: "certifications/index.html",
    projects: "projects/index.html",
    project: "projects/index.html",
    academic: "academic/index.html",
    course: "academic/index.html",
    development: "development/index.html",
    faqs: "faqs/index.html",
    about: "about/index.html",
    contact: "contact/index.html"
  };
  return map[PAGE] === item.href;
}

function renderSidebar() {
  const host = document.getElementById("site-sidebar");
  if (!host) return;

  const nav = NAV_ITEMS.map(function (item) {
    const active = isActiveMain(item);
    const activeClass = active ? " is-active" : "";
    const current = active ? ' aria-current="page"' : "";

    if (item.children) {
      const open = PAGE === "projects" || PAGE === "project";
      const children = item.children.map(function (child) {
        return '<li><a class="nav__sublink" href="' + pageUrl(child.href) + '">' + esc(child.label) + "</a></li>";
      }).join("");
      return '<li class="nav__item nav__item--has-children' + activeClass + '">' +
        '<div class="nav__row">' +
          '<a class="nav__link" href="' + pageUrl(item.href) + '"' + current + ">" + icon(item.icon) + "<span>" + esc(item.label) + "</span></a>" +
          '<button class="nav__toggle" type="button" aria-expanded="' + (open ? "true" : "false") + '" aria-label="Show project links">' + icon("chevron", 15) + "</button>" +
        "</div>" +
        '<ul class="nav__sub"' + (open ? "" : " hidden") + ">" + children + "</ul>" +
        "</li>";
    }

    return '<li class="nav__item' + activeClass + '">' +
      '<a class="nav__link" href="' + pageUrl(item.href) + '"' + current + ">" + icon(item.icon) + "<span>" + esc(item.label) + "</span></a>" +
      "</li>";
  }).join("");

  host.innerHTML =
    '<div class="sidebar__inner">' +
      '<button class="sidebar__close" type="button" aria-label="Close navigation">' + icon("close", 20) + "</button>" +
      '<a class="brand" href="' + pageUrl("index.html") + '" aria-label="Livens Engineer — home">' +
        '<span class="brand__mark">LE<span class="brand__dot"></span></span>' +
        '<span class="brand__text"><strong>LIVENS</strong><span>ENGINEER</span></span>' +
      "</a>" +
      '<p class="sidebar__role">Mechanical Engineering Student<br>Technical Designer</p>' +

      '<div class="site-search">' +
        '<label class="sr-only" for="site-search-input">Search projects and pages</label>' +
        '<span class="site-search__icon">' + icon("search", 17) + "</span>" +
        '<input id="site-search-input" class="site-search__input" type="search" placeholder="Search projects &amp; pages" autocomplete="off" aria-controls="site-search-results" aria-expanded="false" />' +
        '<kbd class="site-search__kbd" aria-hidden="true">/</kbd>' +
        '<div id="site-search-results" class="search-results" hidden></div>' +
      "</div>" +

      '<nav class="nav" aria-label="Main navigation"><ul class="nav__list">' + nav + "</ul></nav>" +

      '<div class="sidebar__card">' +
        '<span class="sidebar__status"><span class="status-dot"></span> Available for collaboration</span>' +
        "<p>" + esc(SITE.availability) + "</p>" +
        '<a class="text-link" href="' + pageUrl("contact/index.html") + '">Start a conversation ' + icon("arrow", 14) + "</a>" +
      "</div>" +

      '<div class="sidebar__socials">' +
        '<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener" aria-label="LinkedIn profile">' + icon("linkedin", 18) + "</a>" +
        '<a href="' + esc(SITE.github) + '" target="_blank" rel="noopener" aria-label="GitHub profile">' + icon("github", 18) + "</a>" +
        '<a href="mailto:' + esc(SITE.email) + '" aria-label="Send an email">' + icon("mail", 18) + "</a>" +
      "</div>" +
      '<p class="sidebar__meta">' + esc(SITE.location) + " · CSWP</p>" +
    "</div>";

  const toggle = host.querySelector(".nav__toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const sub = host.querySelector(".nav__sub");
      if (!sub) return;
      const isHidden = sub.hasAttribute("hidden");
      if (isHidden) sub.removeAttribute("hidden"); else sub.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", isHidden ? "true" : "false");
    });
  }
}

function renderTopbar() {
  const host = document.getElementById("site-topbar");
  if (!host) return;
  host.innerHTML =
    '<header class="topbar">' +
      '<a class="brand brand--compact" href="' + pageUrl("index.html") + '" aria-label="Livens Engineer — home">' +
        '<span class="brand__mark">LE<span class="brand__dot"></span></span>' +
        '<span class="brand__text"><strong>LIVENS</strong><span>ENGINEER</span></span>' +
      "</a>" +
      '<div class="topbar__actions">' +
        '<button class="icon-button js-open-search" type="button" aria-label="Search the site">' + icon("search", 20) + "</button>" +
        '<button class="icon-button js-menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="site-sidebar">' + icon("menu", 22) + "</button>" +
      "</div>" +
    "</header>";
}

function renderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  const year = new Date().getFullYear();
  const links = NAV_ITEMS.map(function (item) {
    return '<li><a href="' + pageUrl(item.href) + '">' + esc(item.label) + "</a></li>";
  }).join("");

  host.innerHTML =
    '<footer class="footer">' +
      '<div class="footer__inner">' +
        '<div class="footer__brand">' +
          '<a class="brand" href="' + pageUrl("index.html") + '">' +
            '<span class="brand__mark">LE<span class="brand__dot"></span></span>' +
            '<span class="brand__text"><strong>LIVENS</strong><span>ENGINEER</span></span>' +
          "</a>" +
          '<p class="footer__principle">' + esc(SITE.principle) + "</p>" +
          '<p class="footer__note">Mechanical design, simulation, CNC manufacturing and product development — documented honestly as the work develops.</p>' +
        "</div>" +
        '<nav class="footer__links" aria-label="Footer navigation"><h2>Explore</h2><ul>' + links + "</ul></nav>" +
        '<div class="footer__contact"><h2>Connect</h2>' +
          '<a href="mailto:' + esc(SITE.email) + '">' + icon("mail", 16) + esc(SITE.email) + "</a>" +
          '<a href="' + esc(SITE.linkedin) + '" target="_blank" rel="noopener">' + icon("linkedin", 16) + "LinkedIn</a>" +
          '<a href="' + esc(SITE.github) + '" target="_blank" rel="noopener">' + icon("github", 16) + "GitHub</a>" +
          '<p class="footer__location">' + esc(SITE.location) + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="footer__bottom">' +
        "<p>© " + year + " " + esc(SITE.fullName) + ". All project documentation is my own unless stated otherwise.</p>" +
        "<p>Last updated " + esc(SITE.lastUpdated) + "</p>" +
      "</div>" +
    "</footer>";
}

function initNavigation() {
  const sidebar = document.getElementById("site-sidebar");
  const menuToggle = document.querySelector(".js-menu-toggle");
  const closeButton = document.querySelector(".sidebar__close");
  const backdrop = document.getElementById("sidebar-backdrop");
  if (!sidebar) return;

  function openNav() {
    sidebar.classList.add("is-open");
    document.body.classList.add("nav-open");
    if (backdrop) { backdrop.hidden = false; }
    if (menuToggle) { menuToggle.setAttribute("aria-expanded", "true"); menuToggle.setAttribute("aria-label", "Close navigation menu"); }
    if (closeButton) closeButton.focus();
  }

  function closeNav(restoreFocus) {
    sidebar.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (backdrop) { backdrop.hidden = true; }
    if (menuToggle) { menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", "Open navigation menu"); }
    if (restoreFocus && menuToggle) menuToggle.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", function () {
    if (sidebar.classList.contains("is-open")) closeNav(true); else openNav();
  });
  if (closeButton) closeButton.addEventListener("click", function () { closeNav(true); });
  if (backdrop) backdrop.addEventListener("click", function () { closeNav(true); });

  sidebar.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 980px)").matches) closeNav(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && sidebar.classList.contains("is-open")) closeNav(true);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980 && sidebar.classList.contains("is-open")) closeNav(false);
  });
}

/* -------------------------------- search -------------------------------- */

function searchIndex() {
  const pages = [
    { title: "Home", href: "index.html", type: "Page", keywords: "home welcome introduction livens engineer design simulate innovate" },
    { title: "All Projects", href: "projects/index.html", type: "Page", keywords: "projects gallery work portfolio finished ongoing" },
    { title: "Finished Projects", href: "projects/index.html?status=finished", type: "Page", keywords: "finished completed projects" },
    { title: "Ongoing Projects", href: "projects/index.html?status=ongoing", type: "Page", keywords: "ongoing current projects in progress" },
    { title: "Academic Journey", href: "academic/index.html", type: "Page", keywords: "university courses study learning notes" },
    { title: "Skills", href: "skills/index.html", type: "Page", keywords: "solidworks cad sheet metal weldments simulation cnc skills" },
    { title: "Certifications", href: "certifications/index.html", type: "Page", keywords: "cswp cswa cswpa certificates solidworks" },
    { title: "Professional Development", href: "development/index.html", type: "Page", keywords: "timeline leadership club workshop training" },
    { title: "FAQs", href: "faqs/index.html", type: "Page", keywords: "questions answers collaboration downloads grades" },
    { title: "About", href: "about/index.html", type: "Page", keywords: "about philosophy interests ambitions learning" },
    { title: "Contact", href: "contact/index.html", type: "Page", keywords: "email linkedin github contact collaboration" }
  ];
  const projects = PROJECTS.map(function (project) {
    return {
      title: project.title,
      href: "projects/project.html?id=" + encodeURIComponent(project.id),
      type: project.sample ? "Sample project" : "Project",
      keywords: [project.title, project.category, project.status, project.short, project.keywords, (project.tools || []).join(" ")].join(" ")
    };
  });
  return pages.concat(projects);
}

function initSearch() {
  const input = document.getElementById("site-search-input");
  const results = document.getElementById("site-search-results");
  if (!input || !results) return;
  const index = searchIndex();

  function closeResults() {
    results.hidden = true;
    results.innerHTML = "";
    input.setAttribute("aria-expanded", "false");
  }

  function showResults(query) {
    const term = query.trim().toLowerCase();
    if (term.length < 2) { closeResults(); return; }
    const matches = index.filter(function (item) {
      return (item.title + " " + item.keywords).toLowerCase().indexOf(term) !== -1;
    }).slice(0, 8);

    if (!matches.length) {
      results.innerHTML = '<p class="search-results__empty">No results for “' + esc(query.trim()) + "”. Try “CAD”, “CNC” or “certification”.</p>";
    } else {
      results.innerHTML = matches.map(function (item) {
        return '<a class="search-result" href="' + pageUrl(item.href) + '">' +
          '<span class="search-result__type">' + esc(item.type) + "</span>" +
          '<span class="search-result__title">' + esc(item.title) + "</span>" +
        "</a>";
      }).join("");
    }
    results.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  input.addEventListener("input", function () { showResults(input.value); });
  input.addEventListener("focus", function () { if (input.value.trim().length > 1) showResults(input.value); });
  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeResults(); input.blur(); }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const first = results.querySelector("a");
      if (first) first.focus();
    }
  });
  results.addEventListener("keydown", function (event) {
    const links = Array.prototype.slice.call(results.querySelectorAll("a"));
    const position = links.indexOf(document.activeElement);
    if (event.key === "ArrowDown") { event.preventDefault(); if (links[position + 1]) links[position + 1].focus(); }
    if (event.key === "ArrowUp") { event.preventDefault(); if (position > 0) links[position - 1].focus(); else input.focus(); }
    if (event.key === "Escape") { closeResults(); input.focus(); }
  });
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".site-search")) closeResults();
  });

  const searchButton = document.querySelector(".js-open-search");
  if (searchButton) {
    searchButton.addEventListener("click", function () {
      const sidebar = document.getElementById("site-sidebar");
      const menuToggle = document.querySelector(".js-menu-toggle");
      if (window.matchMedia("(max-width: 980px)").matches) {
        if (sidebar) sidebar.classList.add("is-open");
        document.body.classList.add("nav-open");
        const backdrop = document.getElementById("sidebar-backdrop");
        if (backdrop) backdrop.hidden = false;
        if (menuToggle) { menuToggle.setAttribute("aria-expanded", "true"); menuToggle.setAttribute("aria-label", "Close navigation menu"); }
      }
      setTimeout(function () { input.focus(); }, 80);
    });
  }

  document.addEventListener("keydown", function (event) {
    const tag = (document.activeElement && document.activeElement.tagName) || "";
    const typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable);
    if (typing) return;
    if (event.key === "/" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      event.preventDefault();
      const sidebar = document.getElementById("site-sidebar");
      if (sidebar && window.matchMedia("(max-width: 980px)").matches) sidebar.classList.add("is-open");
      input.focus();
    }
  });
}

/* ------------------------------- utilities ------------------------------ */

function initUtilities() {
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  document.body.appendChild(progress);

  const backToTop = document.createElement("button");
  backToTop.type = "button";
  backToTop.className = "back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = icon("up", 20);
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(backToTop);

  function onScroll() {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const value = height > 0 ? (window.scrollY / height) * 100 : 0;
    const bar = progress.firstElementChild;
    if (bar) bar.style.width = value + "%";
    backToTop.classList.toggle("is-visible", window.scrollY > 650);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-label", "Image preview");
  dialog.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close image preview">' + icon("close", 22) + "</button>" +
    '<figure><img alt="" /><figcaption></figcaption></figure>';
  document.body.appendChild(dialog);
  const dialogImage = dialog.querySelector("img");
  const dialogCaption = dialog.querySelector("figcaption");

  document.addEventListener("click", function (event) {
    const trigger = event.target.closest("[data-lightbox]");
    if (trigger) {
      const image = trigger.querySelector("img");
      const source = trigger.getAttribute("data-full") || (image && image.src);
      const caption = trigger.getAttribute("data-caption") || (image && image.alt) || "";
      if (source) {
        dialogImage.src = source;
        dialogImage.alt = caption;
        dialogCaption.textContent = caption;
        if (typeof dialog.showModal === "function") dialog.showModal();
        else window.open(source, "_blank", "noopener");
      }
      return;
    }
    if (event.target === dialog) dialog.close();
  });
  dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
}

function initReveal() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (!elements.length) return;
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(function (element) { element.classList.add("is-visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  elements.forEach(function (element) { observer.observe(element); });
}

function bindSiteDetails() {
  document.querySelectorAll("[data-stat='projects']").forEach(function (node) {
    node.textContent = PROJECTS.filter(function (project) { return !project.sample; }).length;
  });
  document.querySelectorAll("[data-stat='certifications']").forEach(function (node) {
    node.textContent = CERTIFICATIONS.length;
  });
  document.querySelectorAll("[data-stat='categories']").forEach(function (node) {
    node.textContent = PROJECT_CATEGORIES.length;
  });
  document.querySelectorAll("[data-stat='tools']").forEach(function (node) {
    node.textContent = TOOLS.length;
  });
  document.querySelectorAll("[data-stat='courses']").forEach(function (node) {
    node.textContent = COURSES.length;
  });
  document.querySelectorAll("[data-email-link]").forEach(function (node) { node.href = "mailto:" + SITE.email; });
  document.querySelectorAll("[data-email-text]").forEach(function (node) { node.textContent = SITE.email; });
  document.querySelectorAll("[data-linkedin-link]").forEach(function (node) { node.href = SITE.linkedin; });
  document.querySelectorAll("[data-github-link]").forEach(function (node) { node.href = SITE.github; });
}

/* ------------------------------ project card ----------------------------- */

function projectCard(project) {
  const percent = getProgress(project);
  const tools = (project.tools || []).slice(0, 3);
  return '<article class="project-card" data-reveal>' +
    '<a class="project-card__media" href="' + projectUrl(project) + '" aria-label="View ' + esc(project.title) + '">' +
      '<img src="' + asset(project.cover) + '" alt="' + esc(project.coverAlt || project.title) + '" width="1600" height="1000" loading="lazy" decoding="async" />' +
      '<span class="status status--' + esc(project.status) + '">' + statusLabel(project.status) + "</span>" +
      (project.sample ? '<span class="sample-flag">Sample</span>' : "") +
      '<span class="project-card__percent">' + percent + "% documented</span>" +
    "</a>" +
    '<div class="project-card__body">' +
      '<div class="project-card__top"><span class="eyebrow">' + esc(project.category) + "</span><span class=\"project-card__period\">" + esc(project.period) + "</span></div>" +
      "<h3><a href=\"" + projectUrl(project) + "\">" + esc(project.title) + "</a></h3>" +
      "<p>" + esc(project.short) + "</p>" +
      tagList(tools) +
      progressMarkup(percent, "Project progress", "progress--sm") +
      '<a class="card-link" href="' + projectUrl(project) + '">View project ' + icon("arrow", 15) + "</a>" +
    "</div>" +
  "</article>";
}

function renderFeaturedProjects() {
  const host = document.getElementById("featured-projects");
  if (!host) return;
  const featured = PROJECTS.filter(function (project) { return project.featured && !project.sample; }).slice(0, 3);
  host.innerHTML = featured.map(projectCard).join("");
}

function renderRecentActivity() {
  const host = document.getElementById("recent-activity");
  if (!host) return;
  host.innerHTML = DEVELOPMENT.slice(0, 3).map(function (entry) {
    return '<li class="mini-timeline__item">' +
      '<span class="mini-timeline__date">' + esc(entry.date) + "</span>" +
      "<div><h3>" + esc(entry.title) + "</h3><p>" + esc(entry.org) + "</p></div>" +
      '<span class="mini-timeline__type">' + esc(entry.type) + "</span>" +
    "</li>";
  }).join("");
}

function renderHomeTags() {
  const host = document.getElementById("home-tools");
  if (!host) return;
  host.innerHTML = TOOLS.slice(0, 6).map(function (tool) { return "<li>" + esc(tool.name) + "</li>"; }).join("");
}

/* ---------------------------- projects gallery --------------------------- */

function initProjectGallery() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const searchInput = document.getElementById("project-search");
  const categorySelect = document.getElementById("project-category");
  const statusButtons = document.querySelectorAll("[data-status-filter]");
  const countNode = document.getElementById("project-count");
  const emptyNode = document.getElementById("projects-empty");
  const clearButton = document.getElementById("clear-project-filters");
  const params = new URLSearchParams(window.location.search);

  let state = {
    query: params.get("q") || "",
    category: params.get("category") || "all",
    status: params.get("status") || "all"
  };
  if (["finished", "ongoing", "all"].indexOf(state.status) === -1) state.status = "all";

  if (searchInput) searchInput.value = state.query;
  if (categorySelect) {
    categorySelect.innerHTML = '<option value="all">All categories</option>' + PROJECT_CATEGORIES.map(function (category) {
      return '<option value="' + esc(category) + '">' + esc(category) + "</option>";
    }).join("");
    categorySelect.value = state.category;
  }
  statusButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", button.getAttribute("data-status-filter") === state.status ? "true" : "false");
  });

  function updateUrl() {
    const next = new URLSearchParams();
    if (state.query) next.set("q", state.query);
    if (state.category !== "all") next.set("category", state.category);
    if (state.status !== "all") next.set("status", state.status);
    const url = window.location.pathname + (next.toString() ? "?" + next.toString() : "");
    window.history.replaceState({}, "", url);
  }

  function applyFilters() {
    const term = state.query.trim().toLowerCase();
    const results = PROJECTS.filter(function (project) {
      if (state.status !== "all" && project.status !== state.status) return false;
      if (state.category !== "all" && project.category !== state.category) return false;
      if (term) {
        const haystack = [project.title, project.short, project.category, project.status, project.period, project.keywords, (project.tools || []).join(" ")].join(" ").toLowerCase();
        if (haystack.indexOf(term) === -1) return false;
      }
      return true;
    });

    grid.innerHTML = results.map(projectCard).join("");
    if (countNode) countNode.textContent = results.length + (results.length === 1 ? " project" : " projects");
    if (emptyNode) emptyNode.hidden = results.length !== 0;
    grid.hidden = results.length === 0;
    if (clearButton) clearButton.hidden = !(state.query || state.category !== "all" || state.status !== "all");
    updateUrl();
    initReveal();
  }

  if (searchInput) searchInput.addEventListener("input", function () { state.query = searchInput.value; applyFilters(); });
  if (categorySelect) categorySelect.addEventListener("change", function () { state.category = categorySelect.value; applyFilters(); });
  statusButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      state.status = button.getAttribute("data-status-filter");
      statusButtons.forEach(function (other) { other.setAttribute("aria-pressed", other === button ? "true" : "false"); });
      applyFilters();
    });
  });
  if (clearButton) clearButton.addEventListener("click", function () {
    state = { query: "", category: "all", status: "all" };
    if (searchInput) searchInput.value = "";
    if (categorySelect) categorySelect.value = "all";
    statusButtons.forEach(function (button) { button.setAttribute("aria-pressed", button.getAttribute("data-status-filter") === "all" ? "true" : "false"); });
    applyFilters();
  });

  applyFilters();
}

/* ----------------------------- project detail ---------------------------- */

function sectionHeading(number, title, subtitle) {
  return '<div class="section-heading">' +
    '<span class="section-heading__num">' + esc(number) + "</span>" +
    "<div><h2>" + esc(title) + "</h2>" + (subtitle ? "<p>" + esc(subtitle) + "</p>" : "") + "</div>" +
  "</div>";
}

function mediaGallery(media, emptyMessage) {
  if (!media || !media.length) {
    return '<p class="empty-note">' + esc(emptyMessage || "Media will be added as the documentation is prepared.") + "</p>";
  }
  return '<div class="media-grid">' + media.map(function (item) {
    return '<figure class="media-card">' +
      '<button class="media-card__button" type="button" data-lightbox data-full="' + asset(item.src) + '" data-caption="' + esc(item.caption || item.alt || "") + '">' +
        '<img src="' + asset(item.src) + '" alt="' + esc(item.alt || item.caption || "Project media") + '" width="1200" height="800" loading="lazy" decoding="async" />' +
        (item.tag ? '<span class="media-card__tag">' + esc(item.tag) + "</span>" : "") +
        '<span class="media-card__zoom">' + icon("search", 16) + "</span>" +
      "</button>" +
      (item.caption ? "<figcaption>" + esc(item.caption) + "</figcaption>" : "") +
    "</figure>";
  }).join("") + "</div>";
}

function renderTasks(project) {
  const percent = getProgress(project);
  const stats = taskStats(project);
  const stages = [];
  (project.tasks || []).forEach(function (task) {
    let group = stages.find(function (item) { return item.name === task.stage; });
    if (!group) { group = { name: task.stage || "General", tasks: [] }; stages.push(group); }
    group.tasks.push(task);
  });

  const statusMeta = {
    done: { label: "Completed", icon: "check" },
    ongoing: { label: "In progress", icon: "clock" },
    pending: { label: "Pending", icon: "circle" }
  };

  const groups = stages.map(function (group) {
    const done = group.tasks.filter(function (task) { return task.status === "done"; }).length;
    return '<section class="task-group">' +
      '<div class="task-group__head"><h3>' + esc(group.name) + "</h3><span>" + done + " / " + group.tasks.length + "</span></div>" +
      '<ul class="task-list">' + group.tasks.map(function (task) {
        const meta = statusMeta[task.status] || statusMeta.pending;
        return '<li class="task task--' + esc(task.status) + '">' +
          '<span class="task__icon">' + icon(meta.icon, 15) + "</span>" +
          '<div class="task__body"><span class="task__title">' + esc(task.title) + "</span>" +
          (task.description ? '<span class="task__desc">' + esc(task.description) + "</span>" : "") + "</div>" +
          '<span class="task__status">' + meta.label + "</span>" +
        "</li>";
      }).join("") + "</ul></section>";
    }).join("");

  return '<div class="task-summary">' +
    '<div class="task-summary__score"><strong>' + percent + "%</strong><span>overall completion</span></div>" +
    '<div class="task-summary__stats">' +
      '<span class="task-stat task-stat--done">' + stats.done + " completed</span>" +
      '<span class="task-stat task-stat--ongoing">' + stats.ongoing + " in progress</span>" +
      '<span class="task-stat task-stat--pending">' + stats.pending + " pending</span>" +
    "</div>" +
    '<div class="task-summary__bar">' + progressMarkup(percent, "Project progress") + "</div>" +
  "</div>" +
  '<div class="task-groups">' + groups + "</div>" +
  '<p class="read-only-note">' + icon("doc", 15) + " This tracker is read-only for visitors. Progress is updated in the project data file so the published percentage stays accurate.</p>";
}

function renderDownloads(project) {
  const downloads = project.downloads || [];
  const videos = project.videos || [];
  let output = '<p class="section-copy">Files are published only when they actually exist. No placeholder download links are shown.</p>';

  if (downloads.length) {
    output += '<ul class="download-list">' + downloads.map(function (item) {
      const extension = (item.file || "").split(".").pop().toUpperCase();
      return '<li class="download-item">' +
        '<span class="download-item__type">' + esc(extension || "FILE") + "</span>" +
        '<span class="download-item__body"><strong>' + esc(item.label) + "</strong>" +
        (item.note ? "<span>" + esc(item.note) + "</span>" : "") +
        (item.size ? '<span class="download-item__size">' + esc(item.size) + "</span>" : "") + "</span>" +
        '<a class="button button--small" href="' + asset(item.file) + '" download>' + icon("download", 15) + "Download</a>" +
      "</li>";
    }).join("") + "</ul>";
  } else {
    output += '<p class="empty-note">' + icon("doc", 16) + " No public files have been added to this project yet. CAD files, drawings and reports will appear here when they are ready.</p>";
  }

  if (videos.length) {
    output += '<h3 class="subheading">Project videos</h3><div class="video-grid">' + videos.map(function (video) {
      if (video.type === "youtube" && video.id) {
        return '<figure class="video-card"><div class="video-card__frame"><iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.id) + '" title="' + esc(video.title || "Project video") + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><figcaption>' + esc(video.title || "Project video") + "</figcaption></figure>";
      }
      return '<figure class="video-card"><div class="video-card__frame"><video controls preload="metadata"' + (video.poster ? ' poster="' + asset(video.poster) + '"' : "") + '><source src="' + asset(video.src) + '" type="video/mp4" />Your browser does not support embedded video.</video></div><figcaption>' + esc(video.title || "Project video") + "</figcaption></figure>";
    }).join("") + "</div>";
  }

  return output;
}

function renderProjectPage() {
  const host = document.getElementById("project-root");
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const project = PROJECTS.find(function (item) { return item.id === id; });

  if (!project) {
    host.innerHTML = '<div class="empty-state">' +
      '<span class="empty-state__icon">' + icon("alert", 34) + "</span>" +
      "<h1>Project not found</h1>" +
      "<p>The project link may be incomplete, or the project may have been renamed. Browse all projects to find the work you are looking for.</p>" +
      '<a class="button" href="' + pageUrl("projects/index.html") + '">' + icon("arrow", 16) + " Back to projects</a>" +
    "</div>";
    return;
  }

  document.title = project.title + " — Livens Engineer";
  const description = project.short;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", description);

  const percent = getProgress(project);
  const stats = taskStats(project);
  const index = PROJECTS.indexOf(project);
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const toc = [
    ["overview", "Project overview"],
    ["inspiration", "Inspiration"],
    ["research", "Research & concept"],
    ["design", "Engineering design"],
    ["manufacturing", "Manufacturing process"],
    ["tasks", "Tasks & progress"],
    ["results", "Results"],
    ["lessons", "Lessons learned"],
    ["resources", "Resources"]
  ];

  host.innerHTML =
    '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + pageUrl("index.html") + '">Home</a><span>/</span><a href="' + pageUrl("projects/index.html") + '">Projects</a><span>/</span><span aria-current="page">' + esc(project.title) + "</span></nav>" +

    '<header class="project-hero">' +
      '<div class="project-hero__media">' +
        '<img src="' + asset(project.cover) + '" alt="' + esc(project.coverAlt || project.title) + '" width="1600" height="1000" />' +
        '<div class="project-hero__badges"><span class="status status--' + esc(project.status) + '">' + statusLabel(project.status) + "</span><span class=\"badge\">" + esc(project.category) + "</span>" + (project.sample ? '<span class="badge badge--red">Sample entry</span>' : "") + "</div>" +
      "</div>" +
      '<div class="project-hero__content">' +
        '<p class="eyebrow">Project documentation</p>' +
        "<h1>" + esc(project.title) + "</h1>" +
        '<p class="lede">' + esc(project.subtitle) + "</p>" +
        '<dl class="meta-grid">' +
          "<div><dt>Role</dt><dd>" + esc(project.role) + "</dd></div>" +
          "<div><dt>Period</dt><dd>" + esc(project.period) + "</dd></div>" +
          "<div><dt>Status</dt><dd>" + statusLabel(project.status) + "</dd></div>" +
          "<div><dt>Category</dt><dd>" + esc(project.category) + "</dd></div>" +
        "</dl>" +
        '<div class="project-hero__tags">' + tagList(project.tools) + "</div>" +
        '<div class="project-hero__progress">' + progressMarkup(percent, "Documented project progress") +
          '<p class="project-hero__taskline">' + stats.done + " completed · " + stats.ongoing + " in progress · " + stats.pending + " pending</p>" +
        "</div>" +
        '<div class="button-row"><a class="button" href="#resources">Project resources ' + icon("download", 16) + '</a><a class="button button--ghost" href="' + pageUrl("projects/index.html") + '">All projects</a></div>' +
      "</div>" +
    "</header>" +

    (project.sample ? '<div class="notice notice--red">' + icon("alert", 18) + "<p><strong>This is a sample placeholder, not a real project.</strong> Replace or delete it in <code>assets/js/data.js</code> once your own project is ready.</p></div>" : "") +

    '<div class="project-layout">' +
      '<div class="project-body">' +

        '<section class="doc-section" id="overview">' + sectionHeading("01", "Project overview") +
          '<p class="section-copy">' + esc(project.overview.intro) + "</p>" +
          '<div class="split-grid">' +
            '<div class="info-panel"><h3>Objectives</h3>' + bulletList(project.overview.objectives) + "</div>" +
            '<div class="info-panel"><h3>Problem addressed</h3><p>' + esc(project.overview.problem) + "</p></div>" +
          "</div>" +
          '<div class="outcome-panel"><span class="outcome-panel__label">Expected / actual outcome</span><p>' + esc(project.overview.outcome) + "</p></div>" +
        "</section>" +

        '<section class="doc-section" id="inspiration">' + sectionHeading("02", "Inspiration and motivation") +
          '<p class="section-copy">' + esc(project.inspiration.text) + "</p>" +
          bulletList(project.inspiration.points, "check-list") +
        "</section>" +

        '<section class="doc-section" id="research">' + sectionHeading("03", "Research and concept development") +
          '<p class="section-copy">' + esc(project.research.text) + "</p>" +
          '<div class="split-grid split-grid--three">' +
            '<div class="info-panel"><h3>Research areas</h3>' + bulletList(project.research.concepts) + "</div>" +
            '<div class="info-panel"><h3>Design considerations</h3>' + bulletList(project.research.considerations) + "</div>" +
            '<div class="info-panel"><h3>Design decisions</h3>' + bulletList(project.research.decisions) + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="doc-section" id="design">' + sectionHeading("04", "Engineering design") +
          '<p class="section-copy">' + esc(project.design.text) + "</p>" +
          mediaGallery(project.design.media, "CAD screenshots, renders and drawings will be added here.") +
          '<div class="split-grid">' +
            '<div class="info-panel"><h3>Materials</h3>' + bulletList(project.design.materials) + "</div>" +
            '<div class="info-panel"><h3>Engineering calculations</h3><ul class="calc-list">' + (project.design.calculations || []).map(function (calc) {
              return '<li><div class="calc-list__top"><strong>' + esc(calc.name) + '</strong><code>' + esc(calc.formula) + "</code></div><span class=\"calc-list__value\">" + esc(calc.value) + '</span><p>' + esc(calc.note) + "</p></li>";
            }).join("") + "</ul></div>" +
          "</div>" +
        "</section>" +

        '<section class="doc-section" id="manufacturing">' + sectionHeading("05", "Manufacturing process") +
          '<p class="section-copy">' + esc(project.manufacturing.intro) + "</p>" +
          '<ol class="stage-list">' + (project.manufacturing.stages || []).map(function (stage, stageIndex) {
            return '<li class="stage">' +
              '<div class="stage__marker">' + String(stageIndex + 1).padStart(2, "0") + "</div>" +
              '<div class="stage__body"><div class="stage__head"><h3>' + esc(stage.title) + "</h3><time>" + esc(stage.date) + "</time></div>" +
              "<p>" + esc(stage.description) + "</p>" +
              (stage.media && stage.media.length ? mediaGallery(stage.media) : "") +
              "</div></li>";
          }).join("") + "</ol>" +
        "</section>" +

        '<section class="doc-section" id="tasks">' + sectionHeading("06", "Project tasks and progress") +
          '<p class="section-copy">A transparent view of what is complete, what is in progress and what is still ahead. The public page shows only the tasks I choose to share.</p>' +
          renderTasks(project) +
        "</section>" +

        '<section class="doc-section" id="results">' + sectionHeading("07", "Final assembly and results") +
          '<p class="section-copy">' + esc(project.results.text) + "</p>" +
          '<div class="result-grid">' +
            '<div class="result-panel result-panel--good"><h3>' + icon("check", 16) + " Achievements</h3>" + bulletList(project.results.achievements) + "</div>" +
            '<div class="result-panel result-panel--warn"><h3>' + icon("alert", 16) + " Limitations</h3>" + bulletList(project.results.limitations) + "</div>" +
            '<div class="result-panel"><h3>' + icon("up", 16) + " Possible improvements</h3>" + bulletList(project.results.improvements) + "</div>" +
          "</div>" +
        "</section>" +

        '<section class="doc-section" id="lessons">' + sectionHeading("08", "Challenges and lessons learned") +
          '<p class="section-copy">' + esc(project.lessons.text) + "</p>" +
          '<div class="split-grid">' +
            '<div class="info-panel"><h3>Problems encountered</h3>' + bulletList(project.lessons.challenges) + "</div>" +
            '<div class="info-panel"><h3>Skills acquired</h3>' + tagList(project.lessons.skills) + "</div>" +
          "</div>" +
          '<h3 class="subheading">What I learned</h3>' + bulletList(project.lessons.lessons, "numbered-list") +
          '<div class="lesson-callout"><span>Next time</span><p>' + esc(project.lessons.differently) + "</p></div>" +
        "</section>" +

        '<section class="doc-section" id="resources">' + sectionHeading("09", "Project resources and downloads") +
          renderDownloads(project) +
        "</section>" +

        '<nav class="project-pager" aria-label="Project navigation">' +
          '<a href="' + projectUrl(previous) + '"><span>Previous project</span><strong>' + esc(previous.title) + "</strong></a>" +
          '<a href="' + projectUrl(next) + '" class="project-pager__next"><span>Next project</span><strong>' + esc(next.title) + "</strong></a>" +
        "</nav>" +

      "</div>" +

      '<aside class="project-toc" aria-label="On this page">' +
        '<p class="project-toc__title">On this page</p>' +
        "<ol>" + toc.map(function (item) {
          return '<li><a href="#' + item[0] + '">' + esc(item[1]) + "</a></li>";
        }).join("") + "</ol>" +
        '<div class="project-toc__meta"><span class="status status--' + esc(project.status) + '">' + statusLabel(project.status) + "</span><p>" + percent + "% documented progress</p></div>" +
      "</aside>" +
    "</div>";

  document.querySelectorAll(".project-toc a").forEach(function (link) {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState({}, "", link.getAttribute("href"));
    });
  });

  initReveal();
}

/* ------------------------------ academic -------------------------------- */

function courseCard(course) {
  return '<article class="course-card" data-reveal>' +
    '<div class="course-card__top"><span class="course-card__code">' + esc(course.code) + "</span><span class=\"badge badge--muted\">" + esc(course.year) + "</span></div>" +
    "<h3><a href=\"" + asset("academic/course.html") + "?id=" + encodeURIComponent(course.id) + "\">" + esc(course.title) + "</a></h3>" +
    '<p class="course-card__intro">' + esc(course.intro) + "</p>" +
    '<div class="course-card__meta"><span>' + course.topics.length + " topics</span><span>" + esc(course.status) + "</span></div>" +
    '<a class="card-link" href="' + asset("academic/course.html") + "?id=" + encodeURIComponent(course.id) + '">Explore course ' + icon("arrow", 15) + "</a>" +
  "</article>";
}

function renderAcademicIndex() {
  const host = document.getElementById("courses-grid");
  if (!host) return;
  host.innerHTML = COURSES.map(courseCard).join("");

  const planned = document.getElementById("planned-courses");
  if (planned) {
    planned.innerHTML = PLANNED_COURSES.map(function (course) {
      return '<li><strong>' + esc(course.title) + "</strong><span>" + esc(course.note) + "</span></li>";
    }).join("");
  }
}

function renderCoursePage() {
  const host = document.getElementById("course-root");
  if (!host) return;
  const id = new URLSearchParams(window.location.search).get("id");
  const course = COURSES.find(function (item) { return item.id === id; });

  if (!course) {
    host.innerHTML = '<div class="empty-state"><span class="empty-state__icon">' + icon("alert", 34) + "</span><h1>Course not found</h1><p>This course entry may have been renamed. Browse the academic journey to find the course you need.</p><a class=\"button\" href=\"" + pageUrl("academic/index.html") + '">' + icon("arrow", 16) + " All courses</a></div>";
    return;
  }

  document.title = course.title + " — Academic Journey — Livens Engineer";

  const sections = [
    ["topics", "Topics covered"],
    ["concepts", "Important concepts"],
    ["difficulties", "Difficulties encountered"],
    ["helped", "What helped me understand"],
    ["resources", "Study resources"],
    ["applications", "Practical applications"],
    ["labs", "Laboratory work & assignments"],
    ["reflection", "Personal reflection"]
  ];

  host.innerHTML =
    '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="' + pageUrl("index.html") + '">Home</a><span>/</span><a href="' + pageUrl("academic/index.html") + '">Academic journey</a><span>/</span><span aria-current="page">' + esc(course.title) + "</span></nav>" +

    '<header class="page-hero page-hero--compact">' +
      '<div class="page-hero__copy"><p class="eyebrow">' + esc(course.year) + " · " + esc(course.status) + "</p><h1>" + esc(course.title) + '</h1><p class="lede">' + esc(course.intro) + "</p>" +
        '<div class="button-row"><a class="button button--ghost" href="' + pageUrl("academic/index.html") + '">' + icon("arrow", 16) + " All courses</a></div>" +
      "</div>" +
      '<div class="page-hero__mark"><span>' + esc(course.code) + "</span><small>Course record</small></div>" +
    "</header>" +

    '<div class="notice">' + icon("book", 18) + "<p>This is a learning record, not a transcript. No grades are displayed, and achievements are only listed when I have entered them.</p></div>" +

    '<div class="project-layout">' +
      '<div class="project-body">' +
        '<section class="doc-section" id="topics">' + sectionHeading("01", "Topics covered") + tagList(course.topics, "tag-list--large") + "</section>" +
        '<section class="doc-section" id="concepts">' + sectionHeading("02", "Important concepts learned") + bulletList(course.concepts, "check-list") + "</section>" +
        '<section class="doc-section" id="difficulties">' + sectionHeading("03", "Difficulties encountered") + bulletList(course.difficulties) + "</section>" +
        '<section class="doc-section" id="helped">' + sectionHeading("04", "What helped me understand") + bulletList(course.helped) + "</section>" +
        '<section class="doc-section" id="resources">' + sectionHeading("05", "Study resources and references") +
          '<ul class="resource-list">' + course.resources.map(function (resource) {
            return "<li><strong>" + esc(resource.title) + "</strong><span>" + esc(resource.note) + "</span></li>";
          }).join("") + "</ul>" +
        "</section>" +
        '<section class="doc-section" id="applications">' + sectionHeading("06", "Practical applications") + bulletList(course.applications) + "</section>" +
        '<section class="doc-section" id="labs">' + sectionHeading("07", "Laboratory work and assignments") + bulletList(course.labs) + "</section>" +
        '<section class="doc-section" id="reflection">' + sectionHeading("08", "Personal reflection") +
          '<blockquote class="reflection">' + esc(course.reflection) + "</blockquote>" +
        "</section>" +
        '<nav class="project-pager" aria-label="Course navigation"><a href="' + pageUrl("academic/index.html") + '"><span>Back to</span><strong>Academic journey</strong></a><a class="project-pager__next" href="' + pageUrl("projects/index.html") + '"><span>Next</span><strong>Engineering projects</strong></a></nav>' +
      "</div>" +
      '<aside class="project-toc" aria-label="On this page"><p class="project-toc__title">On this page</p><ol>' + sections.map(function (section) {
        return '<li><a href="#' + section[0] + '">' + esc(section[1]) + "</a></li>";
      }).join("") + "</ol></aside>" +
    "</div>";

  initReveal();
}

/* --------------------------- skills & certs ----------------------------- */

function levelValue(level) {
  return { "Advanced": 4, "Proficient": 3, "Working knowledge": 2, "Learning": 1 }[level] || 1;
}

function renderSkills() {
  const host = document.getElementById("skills-grid");
  if (!host) return;
  host.innerHTML = SKILLS.map(function (group) {
    return '<section class="skill-group" data-reveal>' +
      '<div class="skill-group__head"><span class="skill-group__icon">' + icon(group.icon, 22) + "</span><div><h2>" + esc(group.title) + "</h2><p>" + esc(group.description) + "</p></div></div>" +
      '<ul class="skill-list">' + group.items.map(function (skill) {
        const value = levelValue(skill.level);
        return '<li class="skill"><div class="skill__top"><strong>' + esc(skill.name) + '</strong><span class="skill__level">' + esc(skill.level) + "</span></div>" +
          '<div class="level-dots" role="img" aria-label="' + esc(skill.level) + '">' + [1, 2, 3, 4].map(function (step) {
            return '<span class="' + (step <= value ? "is-filled" : "") + '"></span>';
          }).join("") + "</div>" +
          "<p>" + esc(skill.note) + "</p></li>";
      }).join("") + "</ul></section>";
  }).join("");

  const tools = document.getElementById("tools-grid");
  if (tools) {
    tools.innerHTML = TOOLS.map(function (tool) {
      return '<li class="tool-chip"><strong>' + esc(tool.name) + "</strong><span>" + esc(tool.note) + "</span></li>";
    }).join("");
  }
}

function renderCertifications() {
  const host = document.getElementById("certifications-grid");
  if (!host) return;
  host.innerHTML = CERTIFICATIONS.map(function (cert) {
    const isPlaceholder = !cert.image || cert.image.indexOf("placeholder") !== -1;
    return '<article class="cert-card" data-reveal>' +
      '<div class="cert-card__media">' +
        '<img src="' + asset(cert.image) + '" alt="' + esc(cert.name) + ' certificate image" width="1200" height="850" loading="lazy" decoding="async" />' +
        (isPlaceholder ? '<span class="cert-card__pending">Image pending</span>' : "") +
      "</div>" +
      '<div class="cert-card__body">' +
        '<span class="eyebrow">' + esc(cert.level) + "</span>" +
        '<div class="cert-card__title"><h2>' + esc(cert.abbreviation) + "</h2><span class=\"badge badge--good\">" + esc(cert.status) + "</span></div>" +
        '<p class="cert-card__name">' + esc(cert.name) + "</p>" +
        "<p>" + esc(cert.description) + "</p>" +
        tagList(cert.focus) +
        '<div class="cert-card__meta"><span>' + esc(cert.issuer) + "</span>" +
          (cert.issued ? "<span>Issued " + esc(cert.issued) + "</span>" : '<span class="muted">Issue date not published</span>') +
        "</div>" +
        (cert.credentialId ? '<p class="cert-card__id">Credential ID: ' + esc(cert.credentialId) + "</p>" : "") +
        (cert.verifyUrl ? '<a class="text-link" href="' + esc(cert.verifyUrl) + '" target="_blank" rel="noopener">Verify credential ' + icon("external", 14) + "</a>" : '<p class="cert-card__verify">Verification link will be added when available.</p>') +
      "</div>" +
    "</article>";
  }).join("");
}

/* ------------------------------ development ----------------------------- */

function renderDevelopment() {
  const host = document.getElementById("timeline");
  if (!host) return;
  host.innerHTML = DEVELOPMENT.map(function (entry, index) {
    return '<li class="timeline__item" data-reveal>' +
      '<div class="timeline__marker"><span>' + String(index + 1).padStart(2, "0") + "</span></div>" +
      '<div class="timeline__body">' +
        '<div class="timeline__top"><span class="eyebrow">' + esc(entry.type) + "</span><time>" + esc(entry.date) + "</time></div>" +
        "<h2>" + esc(entry.title) + "</h2>" +
        '<p class="timeline__org">' + esc(entry.org) + "</p>" +
        bulletList(entry.description) +
        tagList(entry.tags) +
      "</div>" +
    "</li>";
  }).join("");
}

/* ---------------------------------- faqs -------------------------------- */

function renderFaqs() {
  const host = document.getElementById("faq-list");
  if (!host) return;
  host.innerHTML = FAQS.map(function (faq, index) {
    return '<details class="faq-item" data-reveal' + (index === 0 ? " open" : "") + ">" +
      "<summary><span class=\"faq-item__num\">" + String(index + 1).padStart(2, "0") + "</span><span class=\"faq-item__q\">" + esc(faq.q) + "</span><span class=\"faq-item__icon\">" + icon("plus", 18) + "</span></summary>" +
      '<div class="faq-item__a"><p>' + esc(faq.a) + "</p></div>" +
    "</details>";
  }).join("");
}

/* -------------------------------- contact ------------------------------- */

function initContact() {
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const subject = String(data.get("subject") || "Portfolio enquiry").trim();
      const message = String(data.get("message") || "").trim();
      const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      const status = document.getElementById("form-status");
      if (status) status.textContent = "Opening your email app…";
      window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      const original = button.textContent;
      function done(message) {
        button.textContent = message;
        setTimeout(function () { button.textContent = original; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE.email).then(function () { done("Copied!"); }).catch(function () { done("Copy failed"); });
      } else {
        const input = document.createElement("input");
        input.value = SITE.email;
        document.body.appendChild(input);
        input.select();
        try { document.execCommand("copy"); done("Copied!"); } catch (error) { done("Copy failed"); }
        input.remove();
      }
    });
  });
}

/* ---------------------------------- init -------------------------------- */

function init() {
  renderTopbar();
  renderSidebar();
  renderFooter();
  bindSiteDetails();
  initNavigation();
  initSearch();
  initUtilities();
  renderFeaturedProjects();
  renderRecentActivity();
  renderHomeTags();
  initProjectGallery();
  renderProjectPage();
  renderAcademicIndex();
  renderCoursePage();
  renderSkills();
  renderCertifications();
  renderDevelopment();
  renderFaqs();
  initContact();
  initReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
