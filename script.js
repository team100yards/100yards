// Mobile nav toggle, copyright year, and live Firebase config sync
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Keep the footer copyright year current automatically
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function getYouTubeEmbedUrl(input) {
    if (!input) return "https://www.youtube.com/embed/HQSjogAmUxQ?rel=0";
    var trimmed = String(input).trim();
    var match = trimmed.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
    var videoId = (match && match[1]) ? match[1] : trimmed;
    return "https://www.youtube.com/embed/" + videoId + "?rel=0";
  }

  function applyLiveConfig(cfg) {
    if (!cfg) return;

    // Logo & favicon
    if (cfg.LOGO_URL) {
      document.querySelectorAll(".brand-logo").forEach(function (img) {
        img.src = cfg.LOGO_URL;
      });
      var icon = document.querySelector('link[rel="icon"]');
      if (icon) icon.href = cfg.LOGO_URL;
    }

    // Software product links
    if (cfg.COACH_APP_URL) {
      var coachBtn = document.getElementById("coach-app-link");
      if (coachBtn) coachBtn.href = cfg.COACH_APP_URL;
      var launchCoach = document.getElementById("btn-launch-coach");
      if (launchCoach) launchCoach.href = cfg.COACH_APP_URL;
      document.querySelectorAll('a[href*="coachmanagementsystem.web.app"]').forEach(function (a) {
        a.href = cfg.COACH_APP_URL;
      });
    }

    var eventUrl = cfg.EVENT_APP_URL || cfg.APP_URL;
    if (eventUrl) {
      var eventBtn = document.getElementById("event-app-link");
      if (eventBtn) eventBtn.href = eventUrl;
      var launchEvent = document.getElementById("btn-launch-event");
      if (launchEvent) launchEvent.href = eventUrl;
      document.querySelectorAll('a[href*="football-event-managing-system.web.app"]').forEach(function (a) {
        a.href = eventUrl;
      });
    }

    // YouTube & Social links
    if (cfg.YOUTUBE_URL) {
      var ytBtn = document.getElementById("youtube-btn");
      if (ytBtn) ytBtn.href = cfg.YOUTUBE_URL;
      document.querySelectorAll('a[href*="youtube.com"]').forEach(function (a) {
        a.href = cfg.YOUTUBE_URL;
      });
    }
    if (cfg.INSTAGRAM_URL) {
      document.querySelectorAll('a[href*="instagram.com"]').forEach(function (a) {
        a.href = cfg.INSTAGRAM_URL;
      });
    }
    if (cfg.EMAIL) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        a.href = "mailto:" + cfg.EMAIL;
        if (a.textContent.indexOf("@") !== -1) a.textContent = cfg.EMAIL;
      });
    }
    if (cfg.PHONE) {
      document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
        a.href = "tel:" + cfg.PHONE.replace(/[^+\d]/g, "");
        if (/\d/.test(a.textContent)) a.textContent = cfg.PHONE;
      });
    }

    // Featured video on Resources page
    var videoFrame = document.getElementById("video-frame");
    if (videoFrame && cfg.FEATURED_VIDEO_ID) {
      var nextSrc = getYouTubeEmbedUrl(cfg.FEATURED_VIDEO_ID);
      if (videoFrame.src !== nextSrc) videoFrame.src = nextSrc;
    }
    var videoTitle = document.getElementById("video-title");
    if (videoTitle && cfg.FEATURED_VIDEO_TITLE) {
      videoTitle.textContent = cfg.FEATURED_VIDEO_TITLE;
    }

    window.dispatchEvent(new CustomEvent("config:updated", { detail: cfg }));
  }

  // Fetch live config from Firestore REST API (non-blocking; falls back to config.js)
  var docUrl =
    "https://firestore.googleapis.com/v1/projects/team100yards/databases/(default)/documents/siteConfig/main";
  fetch(docUrl, { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) return null;
      return res.json();
    })
    .then(function (data) {
      if (!data || !data.fields) return;
      var cfg = window.CONFIG || {};
      Object.keys(data.fields).forEach(function (key) {
        var field = data.fields[key];
        if (field && typeof field.stringValue === "string" && field.stringValue.trim() !== "") {
          cfg[key] = field.stringValue.trim();
        }
      });
      window.CONFIG = cfg;
      if (cfg.APP_URL) window.TEAM_LINK = cfg.APP_URL;
      applyLiveConfig(cfg);
    })
    .catch(function () {
      // Silently fall back to local config.js defaults
    });
});
