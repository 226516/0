/* ============================================================
   个人网站交互脚本（原生 JavaScript，无任何依赖）
   功能：主题切换 / 移动端菜单 / 打字机 / 滚动高亮 /
        技能条动画 / 表单校验 / 滚动出现
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. 主题切换（记忆用户选择） ---------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle.querySelector(".theme-icon");
  const savedTheme = localStorage.getItem("theme");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }
  applyTheme(savedTheme || "light");

  themeToggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  /* ---------- 2. 移动端菜单 ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  menuToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 3. 打字机效果 ---------- */
  const typingEl = document.getElementById("typing");
  const words = ["热爱创造", "持续学习", "追求极致"];
  let wordIndex = 0, charIndex = 0, deleting = false;

  function type() {
    const word = words[wordIndex];
    if (!deleting) {
      typingEl.textContent = word.slice(0, ++charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }
    } else {
      typingEl.textContent = word.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 80 : 160);
  }
  if (typingEl) type();

  /* ---------- 4. 导航滚动高亮 ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav a");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(function (s) { observer.observe(s); });

  /* ---------- 5. 技能条动画 ---------- */
  const skillBars = document.querySelectorAll(".bar i");
  const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + "%";
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  skillBars.forEach(function (bar) { skillObserver.observe(bar); });

  /* ---------- 6. 表单校验（纯前端演示，不发送数据） ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      note.style.color = "#ef4444";
      note.textContent = "请填写名字、邮箱和内容。";
      return;
    }
    if (!emailOk) {
      note.style.color = "#ef4444";
      note.textContent = "邮箱格式不正确，请检查。";
      return;
    }
    note.style.color = "var(--primary)";
    note.textContent = "✓ 表单校验通过！（静态站点需接入 Formspree 等第三方服务才能真正发送）";
    form.reset();
  });

  /* ---------- 7. 滚动出现动画 ---------- */
  const revealTargets = document.querySelectorAll(".project-card, .skill, .info-item, .about-card, .contact-form");
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(function (el) { revealObserver.observe(el); });

  /* ---------- 8. 页脚年份 ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
