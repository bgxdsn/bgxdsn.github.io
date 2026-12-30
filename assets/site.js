/* ==========================================================================
 * 页面渲染与交互逻辑 —— 一般无需修改本文件，内容请改 assets/data.js
 * ========================================================================== */
(function () {
  "use strict";

  var data = window.SITE_DATA || {};
  var UI = {
    zh: {
      skip: "跳到正文",
      contents: "目录",
      navAria: "页面导航",
      navProjects: "精选项目",
      navPubs: "论文发表",
      navExp: "经历",
      navSkills: "技能",
      navAwards: "荣誉奖项",
      keywords: "关键词",
      basicInfo: "基本信息",
      copy: "复制",
      copied: "已复制",
      themeLabel: "切换明暗主题",
      langLabel: "切换语言",
      secProjects: "精选项目",
      secPubs: "论文发表",
      secExp: "经历",
      secSkills: "技能",
      secAwards: "荣誉奖项",
      kickerProjects: "Selected Work",
      kickerPubs: "Publications",
      kickerExp: "Experience",
      kickerSkills: "Skills",
      kickerAwards: "Awards",
      allProjects: "全部项目 →",
      featured: "主推成果"
    },
    en: {
      skip: "Skip to main content",
      contents: "Contents",
      navAria: "Page navigation",
      navProjects: "Projects",
      navPubs: "Publications",
      navExp: "Experience",
      navSkills: "Skills",
      navAwards: "Awards",
      keywords: "Keywords",
      basicInfo: "Basic Info",
      copy: "Copy",
      copied: "Copied",
      themeLabel: "Toggle dark / light mode",
      langLabel: "Switch language",
      secProjects: "Selected Projects",
      secPubs: "Publications",
      secExp: "Experience",
      secSkills: "Skills",
      secAwards: "Awards",
      kickerProjects: "Selected Work",
      kickerPubs: "Publications",
      kickerExp: "Experience",
      kickerSkills: "Skills",
      kickerAwards: "Awards",
      allProjects: "All projects →",
      featured: "Featured"
    }
  };

  var ICONS = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.337-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zM8.7 17.5H7.3V7.6h1.4v9.9zm-.7-11a.85.85 0 110-1.7.85.85 0 010 1.7zm9.7 11h-1.4v-4.6c0-1.2-.5-1.9-1.5-1.9-.9 0-1.5.6-1.5 1.9v4.6h-1.4v-6.4c0-1.3.3-2.3 1-2.9.6-.5 1.4-.8 2.4-.8 1.8 0 2.4 1.1 2.4 3v7.1z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.9 9h-3.1a15.6 15.6 0 00-1.3-5.5A8 8 0 0118.9 11zM12 4c.9 1.2 1.7 3.3 2 7h-4c.3-3.7 1.1-5.8 2-7zM5.1 13h3.1c.3 2.2 1.1 4.3 1.3 5.5A8 8 0 015.1 13zm3.1-2H5.1a8 8 0 014.4-5.5C8.3 6.7 7.5 8.8 7.2 11zM12 20c-.9-1.2-1.7-3.3-2-7h4c-.3 3.7-1.1 5.8-2 7zm2.5-2.5c.2-1.2 1-3.3 1.3-5.5h3.1a8 8 0 01-4.4 5.5z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.3 3.9A12.14 12.14 0 013.15 4.75a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.6 8.6 0 012 18.4a12.1 12.1 0 006.56 1.92c7.88 0 12.18-6.53 12.18-12.18 0-.19 0-.37-.01-.56A8.7 8.7 0 0022.46 6z"/></svg>',
    wechat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 3C4.36 3 1 5.8 1 9.3c0 1.98 1.08 3.74 2.78 4.9L3.1 17l2.9-1.48c.79.24 1.63.37 2.5.37.31 0 .61-.02.9-.05a5.6 5.6 0 01-.4-2.1c0-3.28 3.14-5.94 7.02-5.94.27 0 .53.02.79.05C16.1 5.2 12.68 3 8.5 3zm-2.6 4.6a1 1 0 110-2 1 1 0 010 2zm5.2 0a1 1 0 110-2 1 1 0 010 2zm4.4 3.2c-3.42 0-6.2 2.26-6.2 5.05s2.78 5.05 6.2 5.05c.72 0 1.41-.11 2.05-.31L21 21l-.56-2.36c1.33-.91 2.16-2.29 2.16-3.84 0-2.79-2.78-5.05-6.2-5.05zm-2.1 3.4a.85.85 0 110-1.7.85.85 0 010 1.7zm4.2 0a.85.85 0 110-1.7.85.85 0 010 1.7z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/></svg>'
  };

  var lang = "zh";
  var theme = "light";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function t(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] != null ? value[lang] : (value.zh != null ? value.zh : (value.en || ""));
  }

  function safeUrl(url) {
    if (!url || url === "#") return "#";
    return /^(https?:|mailto:|#|\/|\.)/i.test(url) ? url : "#";
  }

  function isExternal(url) {
    return /^https?:/i.test(url || "");
  }

  function linkAttrs(url) {
    return isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function ui(key) { return UI[lang][key] || UI.zh[key] || key; }

  var sectionMeta = [
    { key: "projects", id: "projects", nav: "navProjects", title: "secProjects", kicker: "kickerProjects" },
    { key: "publications", id: "publications", nav: "navPubs", title: "secPubs", kicker: "kickerPubs" },
    { key: "experience", id: "experience", nav: "navExp", title: "secExp", kicker: "kickerExp" },
    { key: "skills", id: "skills", nav: "navSkills", title: "secSkills", kicker: "kickerSkills" },
    { key: "awards", id: "awards", nav: "navAwards", title: "secAwards", kicker: "kickerAwards" }
  ];

  function activeSections() {
    return sectionMeta.filter(function (s) {
      var arr = data[s.key];
      return Array.isArray(arr) && arr.length > 0;
    });
  }

  function navHtml(cls) {
    return activeSections().map(function (s) {
      return '<a href="#' + s.id + '">' + esc(ui(s.nav)) + '</a>';
    }).join("");
  }

  function contactHtml() {
    var email = data.email || "";
    var rows = "";
    if (email) {
      rows += '<div class="contact-email-row">' +
        '<a href="mailto:' + esc(email) + '" aria-label="Email ' + esc(email) + '">' +
        '<span class="contact-icon">' + ICONS.mail + '</span>' + esc(email) + '</a>' +
        '<button class="copy-btn" type="button" data-copy="' + esc(email) + '">' + esc(ui("copy")) + '</button>' +
        '</div>';
    }
    (data.links || []).forEach(function (item) {
      var icon = ICONS[item.icon] || ICONS.globe;
      var inner = '<span class="contact-icon">' + icon + '</span>' + esc(item.label);
      if (item.url) {
        var url = safeUrl(item.url);
        rows += '<a href="' + esc(url) + '"' + linkAttrs(url) + '>' + inner + '</a>';
      } else {
        rows += '<span class="contact-static">' + inner + '</span>';
      }
    });
    return rows;
  }

  function chipsHtml(arr) {
    return (arr || []).map(function (x) {
      return '<span class="chip">' + esc(t(x)) + '</span>';
    }).join("");
  }

  function heroMediaHtml(media) {
    if (!media) return "";
    var body = "";
    if (media.type === "video" && media.src) {
      body = '<video class="hero-video" controls muted preload="none" playsinline poster="' + esc(media.poster || "") + '">' +
        '<source src="' + esc(media.src) + '" type="video/mp4"></video>';
    } else if (media.type === "image" && media.src) {
      body = '<img class="hero-media-img" src="' + esc(media.src) + '" alt="' + esc(t(media.captionTitle)) + '" loading="lazy">';
    } else {
      body = '<img class="hero-media-img" src="' + esc(media.poster || "assets/hero-media.svg") + '" alt="' + esc(t(media.captionTitle)) + '">';
    }
    return '<figure class="hero-demo">' + body +
      '<figcaption class="hero-caption"><strong>' + esc(t(media.captionTitle)) + '</strong>' +
      '<span>' + esc(t(media.captionDesc)) + '</span></figcaption></figure>';
  }

  function heroHtml() {
    var h = data.hero || {};
    var actions = (h.actions || []).map(function (a) {
      var url = safeUrl(a.href);
      var cls = "button" + (a.style ? " " + esc(a.style) : "");
      return '<a class="' + cls + '" href="' + esc(url) + '"' + linkAttrs(url) + '>' + esc(t(a.label)) + '</a>';
    }).join("");
    var metrics = (h.metrics || []).map(function (m) {
      return '<div class="metric"><strong>' + esc(m.value) + '</strong><span>' + esc(t(m.label)) + '</span></div>';
    }).join("");
    return '<section class="hero">' +
      '<svg class="traj-svg" viewBox="0 0 800 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true">' +
        '<path id="trajPath" class="traj" pathLength="1" d="M 22 120 C 175 26, 320 26, 430 88 S 660 150, 782 40" />' +
        '<circle class="traj-wp" cx="22" cy="120" r="3.5" style="animation-delay:.1s"></circle>' +
        '<circle class="traj-wp" cx="210" cy="46" r="3" style="animation-delay:.9s"></circle>' +
        '<circle class="traj-wp" cx="430" cy="88" r="3.5" style="animation-delay:1.5s"></circle>' +
        '<circle class="traj-wp" cx="605" cy="140" r="3" style="animation-delay:2.1s"></circle>' +
        '<circle class="traj-wp" cx="782" cy="40" r="3.5" style="animation-delay:2.7s"></circle>' +
        '<g class="traj-effector"><circle r="9" fill="none" stroke="var(--amber)" stroke-width="1.5" opacity="0.6"></circle>' +
        '<circle r="4" fill="var(--amber)"></circle>' +
        '<animateMotion dur="4s" begin="0.25s" repeatCount="indefinite" rotate="auto" calcMode="linear">' +
        '<mpath xlink:href="#trajPath" href="#trajPath"></mpath></animateMotion></g>' +
      '</svg>' +
      '<p class="eyebrow">' + esc(t(h.eyebrow)) + '</p>' +
      '<p class="hero-intro">' + esc(t(h.intro)) + '</p>' +
      heroMediaHtml(h.media) +
      '<div class="hero-actions">' + actions + '</div>' +
      (metrics ? '<div class="metric-grid">' + metrics + '</div>' : '') +
      '</section>';
  }

  function projectsHtml() {
    var cards = (data.projects || []).map(function (p) {
      var results = (p.results || []).map(function (r) {
        return '<div class="result"><strong>' + esc(r.value) + '</strong><span>' + esc(t(r.label)) + '</span></div>';
      }).join("");
      var links = (p.links || []).map(function (l) {
        var url = safeUrl(l.url);
        return '<a href="' + esc(url) + '"' + linkAttrs(url) + '>' + esc(l.label) + '</a>';
      }).join('<span class="sep">·</span>');
      var bullets = (p.bullets || []).map(function (b) {
        return '<li>' + esc(t(b)) + '</li>';
      }).join("");
      return '<article class="project-card" id="' + esc(p.id || "") + '">' +
        (p.image ? '<img class="project-shot" src="' + esc(p.image) + '" alt="' + esc(t(p.title)) + '" loading="lazy">' : '<div></div>') +
        '<div><h3>' + esc(t(p.title)) + '</h3>' +
        '<p class="desc">' + esc(t(p.desc)) + '</p>' +
        (results ? '<div class="result-strip">' + results + '</div>' : '') +
        (bullets ? '<ul class="plain-list">' + bullets + '</ul>' : '') +
        (links ? '<div class="item-links">' + links + '</div>' : '') +
        '</div></article>';
    }).join("");
    return sectionWrap("projects", '<div class="project-grid">' + cards + '</div>');
  }

  function publicationsHtml() {
    var list = (data.publications || []).map(function (p) {
      var links = (p.links || []).map(function (l) {
        var url = safeUrl(l.url);
        return '<a href="' + esc(url) + '"' + linkAttrs(url) + '>' + esc(l.label) + '</a>';
      }).join('<span class="sep">·</span>');
      return '<article class="pub"><h3>' + esc(t(p.title)) + '</h3>' +
        (p.authors ? '<p class="authors">' + esc(p.authors) + '</p>' : '') +
        (p.venue ? '<p class="venue">' + esc(p.venue) + '</p>' : '') +
        (p.abstract ? '<p class="abstract">' + esc(t(p.abstract)) + '</p>' : '') +
        (links ? '<p class="item-links">' + links + '</p>' : '') +
        '</article>';
    }).join("");
    return sectionWrap("publications", '<div class="pub-list">' + list + '</div>');
  }

  function experienceHtml() {
    var list = (data.experience || []).map(function (e) {
      var orgUrl = safeUrl(e.orgUrl);
      var org = orgUrl !== "#" ? '<a href="' + esc(orgUrl) + '"' + linkAttrs(orgUrl) + '>' + esc(e.org) + '</a>' : esc(e.org);
      var bullets = (e.bullets || []).map(function (b) {
        return '<li>' + esc(t(b)) + '</li>';
      }).join("");
      return '<div class="timeline-item"><div class="time">' + esc(e.period) + '</div>' +
        '<div class="timeline-card"><h3>' + org + '</h3>' +
        '<div class="meta">' + esc(t(e.role)) + (e.location ? ' <span class="loc">· ' + esc(t(e.location)) + '</span>' : '') + '</div>' +
        (bullets ? '<ul class="plain-list">' + bullets + '</ul>' : '') +
        '</div></div>';
    }).join("");
    return sectionWrap("experience", '<div class="timeline">' + list + '</div>');
  }

  function skillsHtml() {
    var tones = ["", "green", "red"];
    var grid = (data.skills || []).map(function (s, i) {
      var tags = (s.tags || []).map(function (tag, j) {
        return '<span class="tech ' + tones[(i + j) % tones.length] + '">' + esc(t(tag)) + '</span>';
      }).join("");
      return '<div class="capability"><h3>' + esc(t(s.title)) + '</h3>' +
        '<p>' + esc(t(s.desc)) + '</p><div class="tech-row">' + tags + '</div></div>';
    }).join("");
    return sectionWrap("skills", '<div class="capability-grid">' + grid + '</div>');
  }

  function awardsHtml() {
    var list = (data.awards || []).map(function (a) {
      return '<li><span class="award-badge">' + esc(a.badge || "★") + '</span>' +
        '<span class="award-year">' + esc(a.year || "") + '</span>' +
        '<span class="award-text">' + esc(t(a.text)) + '</span></li>';
    }).join("");
    return sectionWrap("awards", '<ul class="award-list">' + list + '</ul>');
  }

  function sectionWrap(key, inner) {
    var meta = sectionMeta.filter(function (s) { return s.key === key; })[0];
    return '<section class="section" id="' + meta.id + '">' +
      '<div class="section-head"><h2>' + esc(ui(meta.title)) + '</h2>' +
      '<span class="section-kicker">' + esc(ui(meta.kicker)) + '</span></div>' +
      inner + '</section>';
  }

  function render() {
    document.documentElement.lang = lang;

    // 标题与描述
    var name = t(data.name);
    var role = t(data.role);
    document.title = name + " · " + role;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t(data.pitch));

    // 移动端身份条
    var mobileId = document.getElementById("mobile-id");
    if (mobileId) {
      mobileId.innerHTML = (data.avatar ? '<img src="' + esc(data.avatar) + '" alt="" width="48" height="48">' : '') +
        '<div class="mobile-id-text"><h1>' + esc(name) +
        (t(data.nameSub) ? '<span class="name-sub">' + esc(t(data.nameSub)) + '</span>' : '') +
        '</h1><span>' + esc(role) + '</span></div>';
    }

    // 侧栏
    var sidebar = document.getElementById("sidebar");
    if (sidebar) {
      sidebar.innerHTML =
        '<div class="portrait-wrap">' +
          (data.avatar ? '<img class="portrait" src="' + esc(data.avatar) + '" alt="' + esc(name) + '" width="124" height="165">' : '') +
        '</div>' +
        '<div class="identity"><h1>' + esc(name) +
          (t(data.nameSub) ? '<span class="name-sub">' + esc(t(data.nameSub)) + '</span>' : '') +
          '</h1><p class="role">' + esc(role) + '</p>' +
          '<p class="pitch">' + esc(t(data.pitch)) + '</p></div>' +
        '<div class="contact">' + contactHtml() + '</div>' +
        '<nav class="side-section" aria-label="' + esc(ui("navAria")) + '">' +
          '<p class="side-title">' + esc(ui("contents")) + '</p>' +
          '<div class="nav-links">' + navHtml() + '</div></nav>' +
        (data.keywords && data.keywords.length ? '<div class="side-section"><p class="side-title">' + esc(ui("keywords")) + '</p><div class="chip-list">' + chipsHtml(data.keywords) + '</div></div>' : '') +
        (data.basicInfo && data.basicInfo.length ? '<div class="side-section"><p class="side-title">' + esc(ui("basicInfo")) + '</p><div class="chip-list">' + chipsHtml(data.basicInfo) + '</div></div>' : '');
    }

    // 移动端导航
    var mobileNavBody = document.getElementById("mobile-nav-body");
    if (mobileNavBody) {
      var profileLinks = (data.links || []).map(function (l) {
        var label = esc(l.label.split(":")[0]);
        if (!l.url) return '<span>' + label + '</span>';
        var url = safeUrl(l.url);
        return '<a href="' + esc(url) + '"' + linkAttrs(url) + '>' + label + '</a>';
      }).join("");
      mobileNavBody.innerHTML = '<div class="mobile-nav-links">' + navHtml() + '</div>' +
        (profileLinks ? '<div class="mobile-profile-links">' +
          (data.email ? '<a href="mailto:' + esc(data.email) + '">Email</a>' : '') + profileLinks + '</div>' : '');
    }

    // 主内容
    var main = document.getElementById("main");
    if (main) {
      var html = heroHtml();
      var renderers = {
        projects: projectsHtml,
        publications: publicationsHtml,
        experience: experienceHtml,
        skills: skillsHtml,
        awards: awardsHtml
      };
      activeSections().forEach(function (s) { html += renderers[s.key](); });
      html += '<footer class="footer">' + esc(t(data.footer)) + '</footer>';
      main.innerHTML = html;
    }

    document.getElementById("skip-link").textContent = ui("skip");
    document.getElementById("mobile-nav-summary").textContent = ui("contents");
    document.getElementById("lang-toggle").textContent = lang === "zh" ? "EN" : "中";
    document.getElementById("lang-toggle").setAttribute("aria-label", ui("langLabel"));
    document.getElementById("theme-toggle").setAttribute("aria-label", ui("themeLabel"));

    bindDynamicEvents();
    updateActiveNav();
  }

  function bindDynamicEvents() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        var done = function () {
          btn.textContent = ui("copied");
          btn.classList.add("copied");
          setTimeout(function () { btn.textContent = ui("copy"); btn.classList.remove("copied"); }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(done);
        } else {
          var input = document.createElement("textarea");
          input.value = text;
          document.body.appendChild(input);
          input.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(input);
          done();
        }
      });
    });

    // 指标卡鼠标光晕
    document.querySelectorAll(".metric").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    // 点击移动端导航链接后收起目录
    document.querySelectorAll(".mobile-nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        var details = document.querySelector(".mobile-nav");
        if (details) details.removeAttribute("open");
      });
    });
  }

  function updateActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    if (!links.length) return;
    var current = "";
    var offset = window.scrollY + 140;
    activeSections().forEach(function (s) {
      var el = document.getElementById(s.id);
      if (el && el.offsetTop <= offset) current = "#" + s.id;
    });
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === current);
    });
  }

  function applyTheme(value) {
    theme = value;
    document.documentElement.setAttribute("data-theme", value === "dark" ? "dark" : "light");
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = value === "dark" ? "☀" : "🌓";
    try { localStorage.setItem("site-theme", value); } catch (e) {}
  }

  function init() {
    try {
      var savedLang = localStorage.getItem("site-lang");
      if (savedLang === "zh" || savedLang === "en") lang = savedLang;
      else if (data.lang === "en") lang = "en";
    } catch (e) { if (data.lang === "en") lang = "en"; }

    try {
      var savedTheme = localStorage.getItem("site-theme");
      if (savedTheme === "dark" || savedTheme === "light") theme = savedTheme;
      else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) theme = "dark";
    } catch (e) {}
    applyTheme(theme);
    render();

    document.getElementById("lang-toggle").addEventListener("click", function () {
      lang = lang === "zh" ? "en" : "zh";
      try { localStorage.setItem("site-lang", lang); } catch (e) {}
      render();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      applyTheme(theme === "dark" ? "light" : "dark");
    });

    var progress = document.querySelector(".scroll-progress");
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (progress) progress.style.width = pct + "%";
      updateActiveNav();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
