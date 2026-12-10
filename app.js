(function () {
  const config = window.SITE_CONFIG;
  if (!config) return;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已复制邮箱：${text}`);
    } catch {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast(`已复制邮箱：${text}`);
    }
  }

  function initThemeToggle() {
    const toggleBtn = $("#theme-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  function renderProfile() {
    const { profile, nowCard } = config;
    document.title = `${profile.name} · ${profile.role}`;

    const brand = $("#brand-name");
    if (brand) brand.textContent = profile.brand;

    $("#hero-status").textContent = profile.status;
    $("#hero-headline").textContent = profile.headline;
    $("#hero-identity").textContent = `${profile.name} (${profile.englishName}) · ${profile.role}`;
    $("#hero-bio").textContent = profile.bio;
    $("#hero-location").textContent = profile.location;

    const githubBtn = $("#hero-github-btn");
    githubBtn.href = `https://github.com/${profile.githubUsername}`;

    const copyBtn = $("#copy-email-btn");
    const contactEmailLink = $("#contact-email-link");
    const contactCopyBtn = $("#contact-copy-email");

    if (profile.email) {
      copyBtn.addEventListener("click", () => copyText(profile.email));
      contactEmailLink.href = `mailto:${profile.email}`;
      contactEmailLink.textContent = `发送邮件 (${profile.email})`;
      contactCopyBtn.addEventListener("click", () => copyText(profile.email));
    } else {
      copyBtn.style.display = "none";
      contactEmailLink.href = `https://github.com/${profile.githubUsername}`;
      contactEmailLink.target = "_blank";
      contactEmailLink.rel = "noopener noreferrer";
      contactEmailLink.textContent = `前往 GitHub (@${profile.githubUsername}) ↗`;
      contactCopyBtn.style.display = "none";
    }

    $("#now-card-title").textContent = nowCard.title;
    const nowList = $("#now-list");
    nowList.innerHTML = "";
    nowCard.items.forEach((item) => {
      const row = el("div", "now-row");
      row.appendChild(el("dt", "", item.label));
      row.appendChild(el("dd", "", item.value));
      nowList.appendChild(row);
    });

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${profile.name} (${profile.englishName}). All rights reserved.`;
  }

  let activeCategory = "全部";
  const starMap = new Map();

  function renderProjectFilters() {
    const filterBar = $("#project-filters");
    filterBar.innerHTML = "";
    if (!config.projects.length) return;

    const categories = ["全部", ...new Set(config.projects.map((p) => p.category))];

    categories.forEach((category) => {
      const btn = el("button", `filter-btn${category === activeCategory ? " active" : ""}`, category);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));

      btn.addEventListener("click", () => {
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      filterBar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";

    if (!config.projects.length) {
      const empty = el("div", "empty-slot");
      empty.appendChild(el("p", "empty-slot-label", "PROJECTS · TO BE ADDED"));
      empty.appendChild(el("p", "empty-slot-desc", "项目框架已就绪，后续在 config.js 中添加项目即可自动展示。"));
      grid.appendChild(empty);
      return;
    }

    const filtered =
      activeCategory === "全部"
        ? config.projects
        : config.projects.filter((p) => p.category === activeCategory);

    filtered.forEach((project) => {
      const card = el("article", "project-card");

      const body = el("div");
      const top = el("div", "project-top");

      const meta = el("div", "project-meta");
      meta.appendChild(el("span", "", project.year));
      meta.appendChild(el("span", "project-badge", project.status));
      top.appendChild(meta);

      if (project.repo && starMap.has(project.repo)) {
        top.appendChild(el("span", "project-stars", `★ ${starMap.get(project.repo)}`));
      }

      body.appendChild(top);
      body.appendChild(el("h3", "project-title", project.title));
      body.appendChild(el("p", "project-summary", project.summary));

      if (project.highlights) {
        body.appendChild(el("p", "project-highlight", project.highlights));
      }

      const footer = el("div", "project-footer");
      const tags = el("div", "tag-list");
      project.tags.forEach((tag) => {
        tags.appendChild(el("span", "tag", tag));
      });
      footer.appendChild(tags);

      const links = el("div", "project-links");
      if (project.githubUrl) {
        const gh = el("a", "text-link", "GitHub ↗");
        gh.href = project.githubUrl;
        gh.target = "_blank";
        gh.rel = "noopener noreferrer";
        links.appendChild(gh);
      }
      if (project.demoUrl) {
        const demo = el("a", "text-link", "Live Demo ↗");
        demo.href = project.demoUrl;
        demo.target = "_blank";
        demo.rel = "noopener noreferrer";
        links.appendChild(demo);
      }
      if (!project.githubUrl && !project.demoUrl) {
        links.appendChild(el("span", "mono-meta", "Placeholder · 链接待补充"));
      }
      footer.appendChild(links);

      card.appendChild(body);
      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  async function hydrateGitHubStars() {
    if (!config.profile.enableLiveGitHubStars) return;
    const repos = config.projects.map((p) => p.repo).filter(Boolean);
    if (!repos.length) return;

    await Promise.all(
      repos.map(async (repo) => {
        try {
          const res = await fetch(`https://api.github.com/repos/${repo}`);
          if (!res.ok) return;
          const data = await res.json();
          if (typeof data.stargazers_count === "number") {
            starMap.set(repo, data.stargazers_count);
          }
        } catch {
          // 网络受限或 API 限流时静默降级
        }
      })
    );

    if (starMap.size > 0) {
      renderProjects();
    }
  }

  function renderSkills() {
    const grid = $("#skills-grid");
    grid.innerHTML = "";

    config.skills.forEach((group) => {
      const card = el("div", "skill-card reveal");
      card.appendChild(el("h3", "skill-group", group.group));
      card.appendChild(el("p", "skill-desc", group.description));

      const ul = el("ul", "skill-list");
      group.items.forEach((item) => {
        ul.appendChild(el("li", "", item));
      });
      card.appendChild(ul);
      grid.appendChild(card);
    });
  }

  function renderWritings() {
    const list = $("#writing-list");
    list.innerHTML = "";

    if (!config.writings.length) {
      const empty = el("div", "empty-slot empty-slot-inline");
      empty.appendChild(el("p", "empty-slot-label", "NOTES · TO BE ADDED"));
      empty.appendChild(el("p", "empty-slot-desc", "笔记与文章区已留空，后续在 config.js 中填入即可自动展示。"));
      list.appendChild(empty);
      return;
    }

    config.writings.forEach((post) => {
      const hasUrl = Boolean(post.url);
      const item = el(hasUrl ? "a" : "div", "writing-item");
      if (hasUrl) {
        item.href = post.url;
        item.target = "_blank";
        item.rel = "noopener noreferrer";
      }

      item.appendChild(el("span", "writing-date", post.date));
      item.appendChild(el("span", "writing-title", post.title));
      item.appendChild(el("span", "writing-tag", post.tag));
      item.appendChild(el("span", "writing-arrow", hasUrl ? "↗" : "·"));

      list.appendChild(item);
    });
  }

  function renderAbout() {
    const story = $("#about-paragraphs");
    story.innerHTML = "";
    config.about.paragraphs.forEach((text) => {
      story.appendChild(el("p", "", text));
    });

    const timeline = $("#about-timeline");
    timeline.innerHTML = "";
    config.about.timeline.forEach((entry) => {
      const li = el("li", "timeline-item");
      li.appendChild(el("div", "timeline-period", entry.period));
      li.appendChild(el("h3", "timeline-title", entry.title));
      li.appendChild(el("p", "timeline-detail", entry.detail));
      timeline.appendChild(li);
    });
  }

  function renderSocials() {
    const grid = $("#social-grid");
    grid.innerHTML = "";

    config.socials.forEach((social) => {
      const card = el("a", "social-card");
      card.href = social.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const top = el("span", "social-name");
      top.appendChild(el("span", "", social.name));
      top.appendChild(el("span", "", "↗"));

      card.appendChild(top);
      card.appendChild(el("span", "social-handle", social.handle));
      grid.appendChild(card);
    });
  }

  function initRevealObserver() {
    const nodes = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((node) => observer.observe(node));
  }

  function initScrollSpy() {
    const navLinks = $$(".nav-links a");
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if (!sections.length) return;

    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      let activeId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          activeId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", isActive);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 初始化渲染
  initThemeToggle();
  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderSkills();
  renderWritings();
  renderAbout();
  renderSocials();
  initRevealObserver();
  initScrollSpy();
  hydrateGitHubStars();
})();
