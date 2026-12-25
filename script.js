(() => {
  const data = window.portfolioData;
  if (!data) return;

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const renderProjectArt = (project) => {
    return `<div class="project-art">
      <img class="project-image" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.imageAlt)}" loading="lazy" />
    </div>`;
  };

  const projectList = document.querySelector("#project-list");
  projectList.innerHTML = data.projects.map((project) => `
    <article class="project-card reveal">
      ${renderProjectArt(project)}
      <div class="project-info">
        <div class="project-meta"><span>${escapeHTML(project.category)}</span><span class="project-year">Selected project</span></div>
        <h3>${escapeHTML(project.title)}</h3>
        <p class="project-subtitle">${escapeHTML(project.subtitle)}</p>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <ul class="project-details">${project.details.map((detail) => `<li>${escapeHTML(detail)}</li>`).join("")}</ul>
        ${project.outcomes ? `<div class="project-outcomes" aria-label="Evaluation results">${project.outcomes.map((item) => `<div class="outcome"><strong>${escapeHTML(item.value)}</strong><span>${escapeHTML(item.label)}</span></div>`).join("")}</div>` : ""}
        <div class="tech-list" aria-label="Technologies">${project.stack.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div>
        <a class="project-link" href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.repoLabel)} <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `).join("");

  const skillsGrid = document.querySelector("#skills-grid");
  skillsGrid.innerHTML = data.skills.map((skill) => `
    <article class="skill-group reveal">
      <span class="skill-number">${escapeHTML(skill.number)}</span>
      <div>
        <h3>${escapeHTML(skill.title)}</h3>
        <p class="skill-all">${skill.items.map((item) => `<span class="${skill.featured.includes(item) ? "is-featured" : ""}">${escapeHTML(item)}</span>`).join(", ")}</p>
      </div>
      <span class="skill-symbol" aria-hidden="true">{ }</span>
    </article>
  `).join("");

  const metricsGrid = document.querySelector("#leetcode-metrics");
  const leetcode = data.leetcode;
  const formatted = (value) => Number(value).toLocaleString("en-US");
  const snapshotDate = leetcode.snapshot;
  document.querySelector("#leetcode-snapshot-date").textContent = snapshotDate;
  document.querySelector("#leetcode-heading-date").textContent = snapshotDate;
  document.querySelector("#leetcode-note-date").textContent = snapshotDate;
  document.querySelector("#difficulty-total").textContent = formatted(leetcode.totalSolved);
  document.querySelector("#profile-solved").textContent = formatted(leetcode.totalSolved);
  document.querySelector("#activity-days").textContent = `${formatted(leetcode.activeDays)} active days`;
  document.querySelector("#activity-streak").textContent = `${leetcode.maximumStreak}-day maximum streak`;
  document.querySelector("#activity-image").alt = `LeetCode activity calendar screenshot showing ${formatted(leetcode.submissionsPastYear)} submissions in the past year, ${formatted(leetcode.activeDays)} active days and a ${leetcode.maximumStreak}-day all-time maximum streak`;
  document.querySelector("#chart-desc").textContent = `${formatted(leetcode.totalSolved)} solved: ${leetcode.difficulties.map(({ name, count }) => `${formatted(count)} ${name.toLowerCase()}`).join(", ")}.`;

  const metricValue = (metric) => {
    const value = leetcode[metric.key];
    if (metric.format === "percent") return `${value}%`;
    if (metric.format === "days") return `${formatted(value)} days`;
    return formatted(value);
  };
  metricsGrid.innerHTML = leetcode.metrics.map((metric) => `
    <article class="metric-card reveal">
      <strong class="metric-value">${escapeHTML(metricValue(metric))}</strong>
      <div><div class="metric-label">${escapeHTML(metric.label)}</div><div class="metric-note">${escapeHTML(metric.note)}</div></div>
    </article>
  `).join("");

  const arcs = document.querySelector("#difficulty-arcs");
  const legend = document.querySelector("#difficulty-legend");
  const donutValue = document.querySelector("#donut-value");
  const donutLabel = document.querySelector("#donut-label");
  donutValue.textContent = formatted(leetcode.totalSolved);
  const circle = 2 * Math.PI * 70;
  let offset = 0;

  arcs.innerHTML = data.leetcode.difficulties.map((difficulty) => {
    const length = circle * difficulty.count / data.leetcode.totalSolved;
    const segment = `<circle class="chart-segment" data-difficulty="${escapeHTML(difficulty.name)}" cx="90" cy="90" r="70" stroke="${escapeHTML(difficulty.color)}" stroke-dasharray="${length} ${circle - length}" stroke-dashoffset="${-offset}"></circle>`;
    offset += length;
    return segment;
  }).join("");

  legend.innerHTML = data.leetcode.difficulties.map((difficulty) => `
    <button class="difficulty-row" type="button" data-difficulty="${escapeHTML(difficulty.name)}" aria-pressed="false">
      <span class="difficulty-swatch" style="background:${escapeHTML(difficulty.color)}"></span>
      <span class="difficulty-name">${escapeHTML(difficulty.name)}</span>
      <strong class="difficulty-count">${escapeHTML(difficulty.count)}</strong>
    </button>
  `).join("");

  const setDifficulty = (selected) => {
    const isReset = selected && selected.dataset.difficulty === "all";
    const nextName = isReset ? null : selected?.dataset.difficulty || null;
    const currentName = legend.querySelector('[aria-pressed="true"]')?.dataset.difficulty || null;
    const activeName = currentName === nextName ? null : nextName;

    legend.querySelectorAll(".difficulty-row").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.difficulty === activeName));
    });
    arcs.querySelectorAll(".chart-segment").forEach((arc) => {
      arc.classList.toggle("is-dimmed", Boolean(activeName && arc.dataset.difficulty !== activeName));
      arc.classList.toggle("is-highlighted", Boolean(activeName && arc.dataset.difficulty === activeName));
    });

    if (!activeName) {
      donutValue.textContent = String(data.leetcode.totalSolved);
      donutLabel.textContent = "SOLVED";
    } else {
      const difficulty = data.leetcode.difficulties.find((item) => item.name === activeName);
      donutValue.textContent = String(difficulty.count);
      donutLabel.textContent = difficulty.name;
    }
  };

  legend.querySelectorAll(".difficulty-row").forEach((button) => {
    button.addEventListener("click", () => setDifficulty(button));
    button.addEventListener("focus", () => {
      arcs.querySelectorAll(".chart-segment").forEach((arc) => arc.classList.toggle("is-highlighted", arc.dataset.difficulty === button.dataset.difficulty));
    });
    button.addEventListener("blur", () => {
      arcs.querySelectorAll(".chart-segment").forEach((arc) => arc.classList.toggle("is-highlighted", legend.querySelector('[aria-pressed="true"]')?.dataset.difficulty === arc.dataset.difficulty));
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  };

  menuButton.addEventListener("click", () => {
    const willOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(willOpen));
    menuButton.setAttribute("aria-label", willOpen ? "Close navigation" : "Open navigation");
    siteNav.classList.toggle("is-open", willOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const revealTargets = document.querySelectorAll(".reveal, .profile-copy, .contact-links, .journey-entry");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }
  document.documentElement.classList.add("motion-ready");

  const navLinks = [...siteNav.querySelectorAll('a[href^="#"]')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -62% 0px", threshold: 0 });
    sections.forEach((section) => activeObserver.observe(section));
  }

  document.querySelector("#footer-year").textContent = String(new Date().getFullYear());
})();
