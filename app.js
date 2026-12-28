(function () {
  var THEME_KEY = "ai_guide_theme";
  var toastTimer = null;

  function applyTheme(theme) {
    var root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    var toggles = document.querySelectorAll("[data-theme-toggle]");
    toggles.forEach(function (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
    });
  }

  function showToast(message) {
    var toast = document.getElementById("guide-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "guide-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyInviteCode(code) {
    var successMsg = "已复制邀请码 " + code + "，注册时可自动或手动填入";
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(
        function () {
          showToast(successMsg);
        },
        function () {
          if (fallbackCopy(code)) {
            showToast(successMsg);
          } else {
            showToast("复制失败，请手动复制邀请码：" + code);
          }
        }
      );
    } else if (fallbackCopy(code)) {
      showToast(successMsg);
    } else {
      showToast("复制失败，请手动复制邀请码：" + code);
    }
  }

  // 页面渲染前优先恢复主题，避免闪烁
  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) {
    // 忽略隐私模式下 localStorage 异常
  }

  document.addEventListener("DOMContentLoaded", function () {
    var cfg = window.GUIDE_CONFIG || {
      affiliateUrl: "https://101vi.com/?code=V6Umb8HF",
      inviteCode: "V6Umb8HF"
    };

    // 1. 同步所有推广链接
    document.querySelectorAll("[data-aff-link]").forEach(function (el) {
      el.setAttribute("href", cfg.affiliateUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    // 2. 同步所有邀请码显示文本
    document.querySelectorAll("[data-invite-code]").forEach(function (el) {
      el.textContent = cfg.inviteCode;
    });

    // 3. 绑定一键复制邀请码按钮
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyInviteCode(cfg.inviteCode);
      });
    });

    // 4. 绑定深浅色主题切换
    var currentTheme =
      document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(currentTheme);

    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next =
          document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {
          // 忽略异常
        }
      });
    });

    // 5. 绑定 FAQ 手风琴折叠面板
    document.querySelectorAll(".faq-item .faq-question").forEach(function (qBtn) {
      qBtn.addEventListener("click", function () {
        var item = qBtn.closest(".faq-item");
        if (!item) return;
        var willOpen = !item.classList.contains("open");
        item.classList.toggle("open", willOpen);
        qBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });
  });
})();
