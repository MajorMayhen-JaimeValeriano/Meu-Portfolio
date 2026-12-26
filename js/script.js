(() => {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const typingText = document.getElementById("typingText");
  const projectsGrid = document.getElementById("projectsGrid");
  const filters = document.getElementById("projectFilters");
  const dialog = document.getElementById("projectDialog");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tema: respeita a escolha guardada; caso contrário, usa o tema escuro.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("major-theme"); } catch (error) {}
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  function updateThemeButton() {
    const isDark = root.dataset.theme !== "light";
    themeToggle.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
  }

  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("major-theme", root.dataset.theme); } catch (error) {}
    updateThemeButton();
  });
  updateThemeButton();

  // Menu móvel acessível.
  function closeMenu() {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Texto rotativo do destaque.
  const roles = ["Software Developer", "Desenvolvimento Android", "Desenvolvimento Web", "Programação Java"];
  if (!reducedMotion) {
    let roleIndex = 0;
    window.setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      typingText.classList.add("is-changing");
      window.setTimeout(() => {
        typingText.textContent = roles[roleIndex];
        typingText.classList.remove("is-changing");
      }, 180);
    }, 2600);
  }

  // Renderização de projetos a partir de js/projects.js.
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function projectCard(project) {
    const tags = (project.technologies || []).map(tech => `<span>${escapeHTML(tech)}</span>`).join("");
    const statusClass = project.statusType === "complete" ? "status-complete" : "status-progress";
    return `
      <article class="project-card reveal" data-category="${escapeHTML(project.category)}">
        <div class="project-card-top">
          <span class="project-category">${escapeHTML(project.categoryLabel || project.category)}</span>
          <span class="project-status ${statusClass}"><i></i>${escapeHTML(project.status)}</span>
        </div>
        <div class="project-symbol" aria-hidden="true">${project.category === "android" ? "▣" : "</>"}</div>
        <h3>${escapeHTML(project.title)}</h3>
        <p class="project-subtitle">${escapeHTML(project.subtitle || "")}</p>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <div class="project-tags">${tags}</div>
        <div class="project-card-bottom">
          <button class="text-button details-button" type="button" data-project-id="${escapeHTML(project.id)}">Explorar projeto <span aria-hidden="true">↗</span></button>
          <span class="project-index">${String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
        </div>
      </article>`;
  }

  function renderProjects(filter = "all") {
    const visible = projects.filter(project => filter === "all" || project.category === filter);
    projectsGrid.innerHTML = visible.map(projectCard).join("");
    document.getElementById("projectCount").textContent =
      `${String(visible.length).padStart(2, "0")} ${visible.length === 1 ? "projeto" : "projetos"}`;
    observeReveals();
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelectorAll(".filter-btn").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter);
  });

  // Modal nativo: fecha com botão, Escape ou clique fora.
  function activateDialogTab(tabName) {
    document.querySelectorAll(".dialog-tab").forEach(button => {
      const active = button.dataset.tab === tabName;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll(".dialog-panel").forEach(panel => {
      const active = panel.id === `panel${tabName.charAt(0).toUpperCase()}${tabName.slice(1)}`;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
  }

  function openProject(project) {
    document.getElementById("dialogCategory").textContent = project.categoryLabel || "PROJETO";
    document.getElementById("dialogTitle").textContent = project.title;
    document.getElementById("dialogSubtitle").textContent = project.subtitle || "";
    document.getElementById("dialogDescription").textContent = project.details || project.description;
    document.getElementById("dialogStatus").textContent = `Estado: ${project.status}`;

    const techContainer = document.getElementById("dialogTech");
    techContainer.innerHTML = (project.technologies || []).map(tech => `<span>${escapeHTML(tech)}</span>`).join("");

    const features = document.getElementById("dialogFeatures");
    features.innerHTML = (project.features || []).map(feature => `<li>${escapeHTML(feature)}</li>`).join("");
    document.querySelector(".dialog-subheading").hidden = !(project.features && project.features.length);
    features.hidden = !(project.features && project.features.length);

    const gallery = document.getElementById("dialogGallery");
    gallery.innerHTML = (project.gallery || []).map((item, index) => `
      <a class="gallery-item" href="${escapeHTML(item.src)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagem ${index + 1} em tamanho completo">
        <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt || project.title)}" loading="lazy">
        <span>Imagem ${index + 1} ↗</span>
      </a>`).join("");

    document.getElementById("tabGallery").hidden = !(project.gallery && project.gallery.length);
    document.getElementById("tabDownload").hidden = !project.downloadUrl;

    const downloadLink = document.getElementById("dialogDownloadLink");
    downloadLink.href = project.downloadUrl || "#";
    downloadLink.hidden = !project.downloadUrl;

    activateDialogTab("overview");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  projectsGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-project-id]");
    if (!button) return;
    const project = projects.find(item => item.id === button.dataset.projectId);
    if (project) openProject(project);
  });

  document.getElementById("dialogTabs").addEventListener("click", event => {
    const button = event.target.closest("[data-tab]");
    if (button && !button.hidden) activateDialogTab(button.dataset.tab);
  });

  document.getElementById("dialogTabs").addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const visibleTabs = Array.from(document.querySelectorAll(".dialog-tab")).filter(tab => !tab.hidden);
    const current = visibleTabs.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = visibleTabs[(current + direction + visibleTabs.length) % visibleTabs.length];
    next.focus();
    activateDialogTab(next.dataset.tab);
  });

  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  // Animações de entrada sem bloquear conteúdo se não houver IntersectionObserver.
  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("is-visible"));
      return;
    }
    if (!window.revealObserver) {
      window.revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            window.revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    elements.forEach(element => window.revealObserver.observe(element));
  }

  observeReveals();
  renderProjects();

  // Realiza o contacto através do cliente de email do visitante.
  // Não apresenta uma falsa confirmação de envio.
  document.getElementById("currentYear").textContent = String(new Date().getFullYear());
})();
