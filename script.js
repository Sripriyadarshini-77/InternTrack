/**
 * InternTrack - Core Application Logic
 * -------------------------------------
 * Pure Vanilla JavaScript (no external dependencies or paid APIs).
 * All user data persists strictly in browser LocalStorage.
 * All internship listings are fictional demo records from data.js.
 */

(function () {
  "use strict";

  /* ==================== Constants & Storage Keys ==================== */
  const STORAGE_KEYS = {
    saved: "interntrack_saved_v1",
    applications: "interntrack_applications_v1",
    profile: "interntrack_profile_v1",
    recent: "interntrack_recent_v1",
    theme: "interntrack_theme_v1"
  };

  const APPLICATION_STATUSES = [
    "Interested",
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  const VALID_VIEWS = [
    "home",
    "internships",
    "saved",
    "applications",
    "profile",
    "about",
    "contact"
  ];

  const DOMAIN_ICON_MAP = {
    "Data Analytics": "bar-chart",
    "Web Development": "code",
    "Python Development": "terminal",
    "Artificial Intelligence": "cpu",
    "Machine Learning": "layers",
    "Cloud Computing": "cloud",
    "Digital Marketing": "megaphone",
    "UI/UX Design": "palette",
    "Electrical Engineering": "zap",
    "Embedded Systems": "microchip"
  };

  /* ==================== Crisp Inline SVG Icon Library (Lucide-style) ==================== */
  const SVG_ICONS = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    "search-x": '<path d="m13.5 8.5-5 5"/><path d="m8.5 8.5 5 5"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    sliders: '<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',
    "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    "user-check": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    "alert-circle": '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
    "clipboard-list": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
    "shield-check": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    laptop: '<rect width="18" height="12" x="3" y="4" rx="2" ry="2"/><line x1="2" x2="22" y1="20" y2="20"/>',
    "bar-chart": '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    microchip: '<rect width="12" height="12" x="6" y="6" rx="2"/><path d="M9 2v4"/><path d="M15 2v4"/><path d="M9 18v4"/><path d="M15 18v4"/><path d="M2 9h4"/><path d="M2 15h4"/><path d="M18 9h4"/><path d="M18 15h4"/>'
  };

  function createIconSpan(name) {
    const span = document.createElement("span");
    span.setAttribute("data-icon", name);
    span.setAttribute("aria-hidden", "true");
    const paths = SVG_ICONS[name] || SVG_ICONS.info;
    span.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
    return span;
  }

  function hydrateStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      if (!name || el.querySelector("svg")) return;
      const paths = SVG_ICONS[name] || SVG_ICONS.info;
      el.setAttribute("aria-hidden", "true");
      el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
    });
  }

  /* ==================== Safe Data & Storage Helpers ==================== */
  let INTERNSHIPS = Array.isArray(window.DEMO_INTERNSHIPS) ? [...window.DEMO_INTERNSHIPS] : [];
  let DOMAINS = Array.isArray(window.INTERNTRACK_DOMAINS) ? [...window.INTERNTRACK_DOMAINS] : [];

  let INTERNSHIP_MAP = new Map(INTERNSHIPS.map((item) => [item.id, item]));
  let LOCATIONS = Array.from(new Set(INTERNSHIPS.map((item) => item.location))).sort();

  function setInternshipsData(items) {
    if (!Array.isArray(items) || items.length === 0) return;
    INTERNSHIPS = items;
    INTERNSHIP_MAP = new Map(INTERNSHIPS.map((item) => [item.id, item]));
    DOMAINS = Array.from(
      new Set(INTERNSHIPS.map((item) => (typeof item.domain === "string" ? item.domain.trim() : "")).filter(Boolean))
    ).sort();
    LOCATIONS = Array.from(
      new Set(INTERNSHIPS.map((item) => (typeof item.location === "string" ? item.location.trim() : "")).filter(Boolean))
    ).sort();
    if (state.filters.domain && !DOMAINS.includes(state.filters.domain)) state.filters.domain = "";
    if (state.filters.location && !LOCATIONS.includes(state.filters.location)) state.filters.location = "";
    repopulateSelectOptions();
    renderHomeSections();
    refreshActiveViews();
  }

  function isCloudConfigured() {
    return Boolean(window.InternTrackSupabase && window.InternTrackSupabase.isConfigured() && window.InternTrackDB);
  }

  function promptSignIn(reason) {
    showToast(reason || "Please sign in to save this to your account.", "warning");
    if (window.InternTrackUI && typeof window.InternTrackUI.openAuthModal === "function") {
      window.InternTrackUI.openAuthModal("login");
    }
  }

  function safeReadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function sanitizeSavedIds(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter((id) => {
      if (typeof id !== "string" || !INTERNSHIP_MAP.has(id) || seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }

  function sanitizeApplications(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw
      .filter((entry) => {
        if (!entry || typeof entry !== "object") return false;
        if (typeof entry.id !== "string" || !INTERNSHIP_MAP.has(entry.id)) return false;
        if (seen.has(entry.id)) return false;
        seen.add(entry.id);
        return true;
      })
      .map((entry) => ({
        id: entry.id,
        appliedDate: typeof entry.appliedDate === "string" ? entry.appliedDate : getTodayISO(),
        status: APPLICATION_STATUSES.includes(entry.status) ? entry.status : "Applied",
        notes: typeof entry.notes === "string" ? entry.notes.slice(0, 300) : ""
      }));
  }

  function sanitizeProfile(raw) {
    const empty = {
      name: "",
      email: "",
      college: "",
      degree: "",
      graduationYear: "",
      skills: [],
      preferredDomain: "",
      preferredLocation: ""
    };
    if (!raw || typeof raw !== "object") return empty;
    return {
      name: typeof raw.name === "string" ? raw.name.trim().slice(0, 80) : "",
      email: typeof raw.email === "string" ? raw.email.trim().slice(0, 120) : "",
      college: typeof raw.college === "string" ? raw.college.trim().slice(0, 120) : "",
      degree: typeof raw.degree === "string" ? raw.degree.trim().slice(0, 80) : "",
      graduationYear: typeof raw.graduationYear === "string" ? raw.graduationYear.trim().slice(0, 4) : "",
      skills: Array.isArray(raw.skills)
        ? raw.skills
            .filter((s) => typeof s === "string")
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 20)
        : [],
      preferredDomain:
        typeof raw.preferredDomain === "string" && DOMAINS.includes(raw.preferredDomain)
          ? raw.preferredDomain
          : "",
      preferredLocation:
        typeof raw.preferredLocation === "string" && LOCATIONS.includes(raw.preferredLocation)
          ? raw.preferredLocation
          : ""
    };
  }

  function sanitizeRecent(raw) {
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw
      .filter((id) => {
        if (typeof id !== "string" || !INTERNSHIP_MAP.has(id) || seen.has(id)) return false;
        seen.add(id);
        return true;
      })
      .slice(0, 6);
  }

  /* ==================== Application State ==================== */
  const state = {
    currentView: "home",
    authUser: null,
    usingCloudListings: false,
    currentPage: 1,
    pageSize: 12,
    savedIds: sanitizeSavedIds(safeReadStorage(STORAGE_KEYS.saved, [])),
    applications: sanitizeApplications(safeReadStorage(STORAGE_KEYS.applications, [])),
    profile: sanitizeProfile(safeReadStorage(STORAGE_KEYS.profile, null)),
    recentIds: sanitizeRecent(safeReadStorage(STORAGE_KEYS.recent, [])),
    theme: safeReadStorage(STORAGE_KEYS.theme, "light") === "dark" ? "dark" : "light",
    appStatusFilter: "All",
    activeModalInternshipId: null,
    lastFocusedElement: null,
    confirmCallback: null,
    confirmLastFocused: null,
    filters: {
      query: "",
      domain: "",
      location: "",
      workModes: [],
      compensation: [],
      stipendRange: "all",
      duration: "",
      sortBy: "latest"
    }
  };

  /* ==================== Utility Helpers ==================== */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function formatStipend(item) {
    if (!item.isPaid || item.stipend <= 0) return "Unpaid";
    return `₹${Number(item.stipend).toLocaleString("en-IN")}/mo`;
  }

  function formatDate(iso) {
    if (!iso || typeof iso !== "string") return "N/A";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseSkills(raw) {
    if (typeof raw !== "string") return [];
    const seen = new Set();
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => {
        const lower = s.toLowerCase();
        if (!s || seen.has(lower)) return false;
        seen.add(lower);
        return true;
      })
      .slice(0, 20);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function isSaved(id) {
    return state.savedIds.includes(id);
  }

  function getApplication(id) {
    return state.applications.find((a) => a.id === id) || null;
  }

  function getInitials(name) {
    if (!name || !name.trim()) return "ST";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* ==================== Toast Notifications ==================== */
  function showToast(message, variant) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = el("div", `toast${variant ? ` toast-${variant}` : ""}`);
    toast.setAttribute("role", "status");

    const text = el("span", "", message);
    const closeBtn = el("button", "toast-close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Dismiss notification");

    const removeToast = () => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    };

    closeBtn.addEventListener("click", removeToast);
    toast.appendChild(text);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    window.setTimeout(removeToast, 3400);
  }

  /* ==================== Theme Toggle ==================== */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    safeWriteStorage(STORAGE_KEYS.theme, state.theme);

    const btn = document.getElementById("theme-toggle-btn");
    const iconWrap = document.getElementById("theme-toggle-icon");
    if (btn && iconWrap) {
      const nextMode = state.theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${nextMode} mode`);
      btn.setAttribute("title", `Switch to ${nextMode} mode`);
      iconWrap.innerHTML = "";
      iconWrap.appendChild(createIconSpan(state.theme === "dark" ? "sun" : "moon"));
    }
  }

  /* ==================== Header & Navigation ==================== */
  function updateHeaderCounters() {
    const savedBadge = document.getElementById("nav-saved-count");
    const appsBadge = document.getElementById("nav-apps-count");
    const profileLabel = document.getElementById("header-profile-label");

    if (savedBadge) savedBadge.textContent = String(state.savedIds.length);
    if (appsBadge) appsBadge.textContent = String(state.applications.length);
    if (profileLabel) {
      profileLabel.textContent = state.profile.name ? state.profile.name.split(" ")[0] : "Profile";
    }
  }

  function closeMobileMenu() {
    const nav = document.getElementById("primary-nav");
    const btn = document.getElementById("mobile-menu-btn");
    const icon = document.getElementById("mobile-menu-icon");
    if (nav) nav.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (icon) {
      icon.innerHTML = "";
      icon.appendChild(createIconSpan("menu"));
    }
  }

  function navigateTo(view, options) {
    const target = VALID_VIEWS.includes(view) ? view : "home";
    state.currentView = target;

    document.querySelectorAll(".app-view").forEach((section) => {
      section.classList.toggle("active", section.id === `view-${target}`);
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      const isActive = link.getAttribute("data-nav") === target;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const profileBtn = document.getElementById("open-profile-btn");
    if (profileBtn) profileBtn.classList.toggle("active", target === "profile");

    closeMobileMenu();
    closeFiltersDrawer();

    if (!options || options.updateHash !== false) {
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        try {
          window.history.replaceState(null, "", nextHash);
        } catch {
          window.location.hash = nextHash;
        }
      }
    }

    if (target === "home") {
      renderHomeSections();
    } else if (target === "internships") {
      renderListingsWithFeedback(options && options.simulateLoading);
    } else if (target === "saved") {
      renderSavedView();
    } else if (target === "applications") {
      renderApplicationsView();
    } else if (target === "profile") {
      populateProfileForm();
    }

    if (!options || options.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* ==================== Card Component Builder (XSS-Safe) ==================== */
  function createInternshipCard(item) {
    const card = el("article", "internship-card");
    card.dataset.id = item.id;

    // Top row: logo + title/company + save icon
    const top = el("div", "card-top");
    const companyRow = el("div", "card-company-row");
    const logo = el("div", "company-badge", item.logoCode);
    logo.style.backgroundColor = item.logoBg || "#0f294a";
    logo.setAttribute("aria-hidden", "true");

    const titleGroup = el("div", "card-title-group");
    titleGroup.appendChild(el("h3", "card-title", item.title));
    titleGroup.appendChild(el("p", "card-company", item.company));

    companyRow.appendChild(logo);
    companyRow.appendChild(titleGroup);

    const saved = isSaved(item.id);
    const saveBtn = el("button", `save-icon-btn${saved ? " saved" : ""}`);
    saveBtn.type = "button";
    saveBtn.setAttribute("aria-pressed", String(saved));
    saveBtn.setAttribute("aria-label", saved ? `Remove ${item.title} from saved` : `Save ${item.title}`);
    saveBtn.setAttribute("title", saved ? "Remove from saved" : "Save internship");
    saveBtn.appendChild(createIconSpan("bookmark"));
    saveBtn.addEventListener("click", () => toggleSaveInternship(item.id));

    top.appendChild(companyRow);
    top.appendChild(saveBtn);
    card.appendChild(top);

    // Badges row
    const badges = el("div", "card-badges");
    badges.appendChild(el("span", "badge badge-domain", item.domain));
    badges.appendChild(el("span", `badge ${item.isPaid ? "badge-paid" : "badge-unpaid"}`, item.isPaid ? "Paid" : "Unpaid"));

    const existingApp = getApplication(item.id);
    if (existingApp) {
      badges.appendChild(el("span", "badge badge-applied", `Tracked: ${existingApp.status}`));
    }
    card.appendChild(badges);

    // Meta grid
    const meta = el("div", "card-meta");
    const metaEntries = [
      { icon: "map-pin", text: item.location, cls: "" },
      { icon: "laptop", text: item.workMode, cls: "" },
      { icon: "wallet", text: formatStipend(item), cls: "meta-stipend" },
      { icon: "clock", text: item.durationLabel, cls: "" }
    ];
    metaEntries.forEach((m) => {
      const mEl = el("div", `meta-item${m.cls ? ` ${m.cls}` : ""}`);
      mEl.appendChild(createIconSpan(m.icon));
      mEl.appendChild(el("span", "", m.text));
      meta.appendChild(mEl);
    });
    card.appendChild(meta);

    // Skills
    const skillsWrap = el("div", "skill-chips");
    item.skills.slice(0, 4).forEach((skill) => {
      skillsWrap.appendChild(el("span", "skill-chip", skill));
    });
    if (item.skills.length > 4) {
      skillsWrap.appendChild(el("span", "skill-chip", `+${item.skills.length - 4}`));
    }
    card.appendChild(skillsWrap);

    // Footer buttons
    const footer = el("div", "card-footer");
    const detailsBtn = el("button", "btn btn-primary btn-sm btn-details", "View Details");
    detailsBtn.type = "button";
    detailsBtn.addEventListener("click", () => openDetailsModal(item.id, detailsBtn));

    const saveTextBtn = el("button", `btn btn-sm ${saved ? "btn-blue" : "btn-outline"}`, saved ? "Saved" : "Save");
    saveTextBtn.type = "button";
    saveTextBtn.setAttribute("aria-pressed", String(saved));
    saveTextBtn.addEventListener("click", () => toggleSaveInternship(item.id));

    footer.appendChild(detailsBtn);
    footer.appendChild(saveTextBtn);
    card.appendChild(footer);

    return card;
  }

  /* ==================== Home View Rendering ==================== */
  function renderHeroStats() {
    const totalEl = document.getElementById("hero-total-count");
    const domainEl = document.getElementById("hero-domain-count");
    const remoteEl = document.getElementById("hero-remote-count");
    const paidEl = document.getElementById("hero-paid-count");

    if (totalEl) totalEl.textContent = String(INTERNSHIPS.length);
    if (domainEl) domainEl.textContent = String(DOMAINS.length);
    if (remoteEl) remoteEl.textContent = String(INTERNSHIPS.filter((i) => i.workMode === "Remote").length);
    if (paidEl) paidEl.textContent = String(INTERNSHIPS.filter((i) => i.isPaid).length);
  }

  function getRecommendedInternships() {
    const hasPrefs =
      state.profile.preferredDomain ||
      state.profile.preferredLocation ||
      state.profile.skills.length > 0;

    if (!hasPrefs) {
      return {
        personalized: false,
        items: [...INTERNSHIPS].sort((a, b) => b.stipend - a.stipend).slice(0, 3)
      };
    }

    const userSkillsLower = state.profile.skills.map((s) => s.toLowerCase());
    const scored = INTERNSHIPS.map((item) => {
      let score = 0;
      if (state.profile.preferredDomain && item.domain === state.profile.preferredDomain) {
        score += 5;
      }
      if (state.profile.preferredLocation && item.location === state.profile.preferredLocation) {
        score += 2;
      }
      item.skills.forEach((skill) => {
        const sl = skill.toLowerCase();
        if (userSkillsLower.some((us) => sl.includes(us) || us.includes(sl))) {
          score += 3;
        }
      });
      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score || b.item.postedDate.localeCompare(a.item.postedDate));
    return {
      personalized: true,
      items: scored.slice(0, 3).map((entry) => entry.item)
    };
  }

  function renderRecommendedSection() {
    const grid = document.getElementById("recommended-grid");
    const subtitle = document.getElementById("recommended-subtitle");
    if (!grid) return;

    const { personalized, items } = getRecommendedInternships();
    if (subtitle) {
      if (personalized) {
        const parts = [];
        if (state.profile.preferredDomain) parts.push(state.profile.preferredDomain);
        if (state.profile.skills.length) parts.push(`${state.profile.skills.length} skill(s)`);
        if (state.profile.preferredLocation) parts.push(state.profile.preferredLocation);
        subtitle.textContent = `Personalized matches using your profile (${parts.join(" · ")}).`;
      } else {
        subtitle.textContent = "Highlighted opportunities across popular domains. Set up your profile for personalized matches.";
      }
    }

    grid.innerHTML = "";
    items.forEach((item) => grid.appendChild(createInternshipCard(item)));
  }

  function renderDomainGrid() {
    const grid = document.getElementById("domain-grid");
    if (!grid) return;
    grid.innerHTML = "";

    DOMAINS.forEach((domain) => {
      const count = INTERNSHIPS.filter((i) => i.domain === domain).length;
      const btn = el("button", "domain-card");
      btn.type = "button";

      const iconWrap = el("span", "domain-card-icon");
      iconWrap.appendChild(createIconSpan(DOMAIN_ICON_MAP[domain] || "briefcase"));

      btn.appendChild(iconWrap);
      btn.appendChild(el("span", "domain-card-title", domain));
      btn.appendChild(el("span", "domain-card-count", `${count} ${count === 1 ? "role" : "roles"}`));

      btn.addEventListener("click", () => {
        resetFiltersState();
        state.filters.domain = domain;
        syncFiltersToUI();
        navigateTo("internships", { simulateLoading: true });
      });

      grid.appendChild(btn);
    });
  }

  function renderRecentlyViewed() {
    const section = document.getElementById("recently-viewed-section");
    const grid = document.getElementById("recently-viewed-grid");
    if (!section || !grid) return;

    const items = state.recentIds.map((id) => INTERNSHIP_MAP.get(id)).filter(Boolean);
    if (!items.length) {
      section.hidden = true;
      grid.innerHTML = "";
      return;
    }

    section.hidden = false;
    grid.innerHTML = "";
    items.slice(0, 3).forEach((item) => grid.appendChild(createInternshipCard(item)));
  }

  function renderStatisticsDashboard() {
    const container = document.getElementById("stats-dashboard");
    if (!container) return;
    container.innerHTML = "";

    const total = INTERNSHIPS.length || 1;
    const paidItems = INTERNSHIPS.filter((i) => i.isPaid);
    const avgPaidStipend = paidItems.length
      ? Math.round(paidItems.reduce((sum, i) => sum + i.stipend, 0) / paidItems.length)
      : 0;
    const maxStipend = INTERNSHIPS.reduce((max, i) => Math.max(max, i.stipend), 0);

    // Left Panel: Top Domains
    const domainPanel = el("div", "stats-panel");
    domainPanel.appendChild(el("h3", "", "Listings by Domain"));
    const domainBars = el("div", "stats-bar-list");

    DOMAINS.forEach((domain) => {
      const count = INTERNSHIPS.filter((i) => i.domain === domain).length;
      const pct = Math.round((count / total) * 100);
      const row = el("div", "stats-bar-row");
      row.appendChild(el("span", "stats-bar-label", domain));
      const track = el("div", "stats-bar-track");
      const fill = el("div", "stats-bar-fill");
      fill.style.width = `${Math.max(pct * 3, 10)}%`;
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el("span", "stats-bar-value", String(count)));
      domainBars.appendChild(row);
    });
    domainPanel.appendChild(domainBars);

    // Right Panel: Modes & Stipend Summary
    const rightStack = el("div", "stats-kpi-stack");

    const modePanel = el("div", "stats-panel");
    modePanel.appendChild(el("h3", "", "Work Mode & Compensation"));
    const modeBars = el("div", "stats-bar-list");
    const modeRows = [
      { label: "Remote", count: INTERNSHIPS.filter((i) => i.workMode === "Remote").length, cls: "sky" },
      { label: "Hybrid", count: INTERNSHIPS.filter((i) => i.workMode === "Hybrid").length, cls: "" },
      { label: "On-site", count: INTERNSHIPS.filter((i) => i.workMode === "On-site").length, cls: "navy" },
      { label: "Paid Roles", count: paidItems.length, cls: "green" }
    ];
    modeRows.forEach((entry) => {
      const pct = Math.round((entry.count / total) * 100);
      const row = el("div", "stats-bar-row");
      row.appendChild(el("span", "stats-bar-label", entry.label));
      const track = el("div", "stats-bar-track");
      const fill = el("div", `stats-bar-fill ${entry.cls}`.trim());
      fill.style.width = `${pct}%`;
      track.appendChild(fill);
      row.appendChild(track);
      row.appendChild(el("span", "stats-bar-value", `${pct}%`));
      modeBars.appendChild(row);
    });
    modePanel.appendChild(modeBars);

    const kpiPanel = el("div", "stats-panel");
    kpiPanel.appendChild(el("h3", "", "Quick Snapshot"));
    const kpiGrid = el("div", "stats-summary-grid");
    const kpis = [
      { label: "Avg. Paid Stipend", value: `₹${avgPaidStipend.toLocaleString("en-IN")}` },
      { label: "Highest Stipend", value: `₹${maxStipend.toLocaleString("en-IN")}` },
      { label: "Saved by You", value: String(state.savedIds.length) },
      { label: "Tracked Apps", value: String(state.applications.length) }
    ];
    kpis.forEach((kpi) => {
      const card = el("div", "mini-kpi-card");
      card.appendChild(el("div", "mini-kpi-label", kpi.label));
      card.appendChild(el("div", "mini-kpi-value", kpi.value));
      kpiGrid.appendChild(card);
    });
    kpiPanel.appendChild(kpiGrid);

    rightStack.appendChild(modePanel);
    rightStack.appendChild(kpiPanel);

    container.appendChild(domainPanel);
    container.appendChild(rightStack);
  }

  function renderHomeSections() {
    renderHeroStats();
    renderRecommendedSection();
    renderDomainGrid();
    renderRecentlyViewed();
    renderStatisticsDashboard();
  }

  /* ==================== Filtering & Sorting Engine ==================== */
  function repopulateSelectOptions() {
    const clearExtra = (select) => {
      if (!select) return;
      while (select.options.length > 1) select.remove(1);
    };
    clearExtra(document.getElementById("filter-domain"));
    clearExtra(document.getElementById("profile-domain"));
    clearExtra(document.getElementById("filter-location"));
    clearExtra(document.getElementById("profile-location"));
    populateSelectOptions();
    syncFiltersToUI();
  }

  function populateSelectOptions() {
    const domainSelects = [
      document.getElementById("filter-domain"),
      document.getElementById("profile-domain")
    ];
    domainSelects.forEach((select) => {
      if (!select) return;
      DOMAINS.forEach((domain) => {
        const opt = document.createElement("option");
        opt.value = domain;
        opt.textContent = domain;
        select.appendChild(opt);
      });
    });

    const locationSelects = [
      document.getElementById("filter-location"),
      document.getElementById("profile-location")
    ];
    locationSelects.forEach((select) => {
      if (!select) return;
      LOCATIONS.forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc;
        opt.textContent = loc;
        select.appendChild(opt);
      });
    });
  }

  function resetFiltersState() {
    state.filters = {
      query: "",
      domain: "",
      location: "",
      workModes: [],
      compensation: [],
      stipendRange: "all",
      duration: "",
      sortBy: "latest"
    };
  }

  function syncFiltersToUI() {
    const searchInput = document.getElementById("listing-search-input");
    const heroInput = document.getElementById("hero-search-input");
    const domainEl = document.getElementById("filter-domain");
    const locationEl = document.getElementById("filter-location");
    const stipendEl = document.getElementById("filter-stipend");
    const durationEl = document.getElementById("filter-duration");
    const sortEl = document.getElementById("sort-select");

    if (searchInput) searchInput.value = state.filters.query;
    if (heroInput) heroInput.value = state.filters.query;
    if (domainEl) domainEl.value = state.filters.domain;
    if (locationEl) locationEl.value = state.filters.location;
    if (stipendEl) stipendEl.value = state.filters.stipendRange;
    if (durationEl) durationEl.value = state.filters.duration;
    if (sortEl) sortEl.value = state.filters.sortBy;

    document.querySelectorAll('input[name="workMode"]').forEach((cb) => {
      cb.checked = state.filters.workModes.includes(cb.value);
    });
    document.querySelectorAll('input[name="compensation"]').forEach((cb) => {
      cb.checked = state.filters.compensation.includes(cb.value);
    });
  }

  function matchesStipendRange(item, range) {
    if (range === "all") return true;
    if (range === "unpaid") return !item.isPaid || item.stipend === 0;
    if (range === "1-10000") return item.isPaid && item.stipend >= 1 && item.stipend <= 10000;
    if (range === "10001-20000") return item.isPaid && item.stipend >= 10001 && item.stipend <= 20000;
    if (range === "20001+") return item.isPaid && item.stipend >= 20001;
    return true;
  }

  function getFilteredInternships() {
    const f = state.filters;
    const query = f.query.trim().toLowerCase();

    const filtered = INTERNSHIPS.filter((item) => {
      if (query) {
        const haystack = [
          item.title,
          item.company,
          item.domain,
          item.location,
          ...item.skills
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (f.domain && item.domain !== f.domain) return false;
      if (f.location && item.location !== f.location) return false;

      if (f.workModes.length > 0 && !f.workModes.includes(item.workMode)) {
        return false;
      }

      if (f.compensation.length === 1) {
        if (f.compensation[0] === "paid" && !item.isPaid) return false;
        if (f.compensation[0] === "unpaid" && item.isPaid) return false;
      }

      if (!matchesStipendRange(item, f.stipendRange)) return false;

      if (f.duration && item.durationMonths !== Number(f.duration)) return false;

      return true;
    });

    const sorted = [...filtered];
    if (f.sortBy === "stipend-desc") {
      sorted.sort((a, b) => b.stipend - a.stipend || a.title.localeCompare(b.title));
    } else if (f.sortBy === "title-asc") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => b.postedDate.localeCompare(a.postedDate) || a.title.localeCompare(b.title));
    }

    return sorted;
  }

  function getActiveFilterChips() {
    const f = state.filters;
    const chips = [];
    if (f.query.trim()) {
      chips.push({ label: `Search: "${f.query.trim()}"`, clear: () => (f.query = "") });
    }
    if (f.domain) {
      chips.push({ label: `Domain: ${f.domain}`, clear: () => (f.domain = "") });
    }
    if (f.location) {
      chips.push({ label: `Location: ${f.location}`, clear: () => (f.location = "") });
    }
    f.workModes.forEach((mode) => {
      chips.push({
        label: `Mode: ${mode}`,
        clear: () => {
          f.workModes = f.workModes.filter((m) => m !== mode);
        }
      });
    });
    f.compensation.forEach((comp) => {
      chips.push({
        label: comp === "paid" ? "Paid Only" : "Unpaid Only",
        clear: () => {
          f.compensation = f.compensation.filter((c) => c !== comp);
        }
      });
    });
    if (f.stipendRange !== "all") {
      const labels = {
        unpaid: "Stipend: Unpaid",
        "1-10000": "Stipend: ₹1–₹10,000",
        "10001-20000": "Stipend: ₹10,001–₹20,000",
        "20001+": "Stipend: ₹20,001+"
      };
      chips.push({
        label: labels[f.stipendRange] || f.stipendRange,
        clear: () => (f.stipendRange = "all")
      });
    }
    if (f.duration) {
      chips.push({ label: `Duration: ${f.duration} Months`, clear: () => (f.duration = "") });
    }
    return chips;
  }

  function renderListings() {
    const grid = document.getElementById("listings-grid");
    const empty = document.getElementById("listings-empty");
    const loading = document.getElementById("listings-loading");
    const countEl = document.getElementById("results-count");
    const chipsBar = document.getElementById("active-filters-bar");
    const mobileCount = document.getElementById("mobile-filter-count");

    if (!grid || !empty || !countEl) return;
    window.clearTimeout(loadingTimer);
    if (loading) loading.hidden = true;

    const results = getFilteredInternships();
    countEl.textContent = `Showing ${results.length} of ${INTERNSHIPS.length} internships`;

    const chips = getActiveFilterChips();
    if (mobileCount) {
      mobileCount.hidden = chips.length === 0;
      mobileCount.textContent = String(chips.length);
    }

    if (chipsBar) {
      chipsBar.innerHTML = "";
      if (chips.length > 0) {
        chipsBar.hidden = false;
        chips.forEach((chip) => {
          const pill = el("span", "filter-chip");
          pill.appendChild(el("span", "", chip.label));
          const rm = el("button", "", "×");
          rm.type = "button";
          rm.setAttribute("aria-label", `Remove filter ${chip.label}`);
          rm.addEventListener("click", () => {
            chip.clear();
            syncFiltersToUI();
            renderListings();
          });
          pill.appendChild(rm);
          chipsBar.appendChild(pill);
        });
      } else {
        chipsBar.hidden = true;
      }
    }

    grid.innerHTML = "";
    if (results.length === 0) {
      grid.hidden = true;
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.hidden = false;
    results.forEach((item) => grid.appendChild(createInternshipCard(item)));
  }

  let loadingTimer = null;
  function renderListingsWithFeedback(simulateLoading) {
    const loading = document.getElementById("listings-loading");
    const grid = document.getElementById("listings-grid");
    const empty = document.getElementById("listings-empty");

    if (!simulateLoading || !loading || !grid) {
      renderListings();
      return;
    }

    window.clearTimeout(loadingTimer);
    grid.hidden = true;
    if (empty) empty.hidden = true;
    loading.hidden = false;

    loadingTimer = window.setTimeout(() => {
      renderListings();
    }, 180);
  }

  function openFiltersDrawer() {
    const panel = document.getElementById("filters-panel");
    const backdrop = document.getElementById("filters-backdrop");
    if (!panel || !backdrop) return;
    panel.classList.add("open");
    backdrop.hidden = false;
    document.body.classList.add("drawer-open");
  }

  function closeFiltersDrawer() {
    const panel = document.getElementById("filters-panel");
    const backdrop = document.getElementById("filters-backdrop");
    if (!panel || !backdrop) return;
    panel.classList.remove("open");
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }

  /* ==================== Save / Bookmark Logic ==================== */
  async function toggleSaveInternship(id) {
    const item = INTERNSHIP_MAP.get(id);
    if (!item) return;

    const alreadySaved = isSaved(id);

    if (isCloudConfigured()) {
      if (!state.authUser) {
        promptSignIn("Please sign in to save internships to your account.");
        return;
      }
      const res = alreadySaved
        ? await window.InternTrackDB.unsaveInternship(state.authUser.id, id)
        : await window.InternTrackDB.saveInternship(state.authUser.id, id);
      if (!res.ok) {
        showToast(res.error || "Could not update saved internships.", "danger");
        return;
      }
    }

    if (alreadySaved) {
      state.savedIds = state.savedIds.filter((savedId) => savedId !== id);
      showToast(`Removed "${item.title}" from saved list.`, "warning");
    } else {
      state.savedIds = [id, ...state.savedIds.filter((savedId) => savedId !== id)];
      showToast(`Saved "${item.title}" to your shortlist.`, "success");
    }

    if (!state.authUser) safeWriteStorage(STORAGE_KEYS.saved, state.savedIds);
    updateHeaderCounters();
    refreshActiveViews();
    if (state.activeModalInternshipId === id) {
      updateModalButtons(id);
    }
  }

  function renderSavedView() {
    const grid = document.getElementById("saved-grid");
    const empty = document.getElementById("saved-empty");
    const pill = document.getElementById("saved-summary-pill");
    const clearBtn = document.getElementById("clear-saved-btn");
    if (!grid || !empty) return;

    const items = state.savedIds.map((id) => INTERNSHIP_MAP.get(id)).filter(Boolean);
    if (pill) pill.textContent = `${items.length} Saved`;
    if (clearBtn) clearBtn.hidden = items.length === 0;

    grid.innerHTML = "";
    if (items.length === 0) {
      grid.hidden = true;
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.hidden = false;
    items.forEach((item) => grid.appendChild(createInternshipCard(item)));
  }

  /* ==================== Application Tracking Logic ==================== */
  async function markAsApplied(id) {
    const item = INTERNSHIP_MAP.get(id);
    if (!item) return;

    if (getApplication(id)) {
      showToast(`"${item.title}" is already in My Applications.`, "warning");
      return;
    }

    if (isCloudConfigured()) {
      if (!state.authUser) {
        promptSignIn("Please sign in to track applications in your account.");
        return;
      }
      const res = await window.InternTrackDB.createApplication(state.authUser.id, id, "Applied", "");
      if (!res.ok) {
        showToast(res.error || "Could not save application.", "danger");
        return;
      }
    }

    state.applications.unshift({
      id,
      appliedDate: getTodayISO(),
      status: "Applied",
      notes: ""
    });

    if (!state.authUser) safeWriteStorage(STORAGE_KEYS.applications, state.applications);
    updateHeaderCounters();
    refreshActiveViews();
    if (state.activeModalInternshipId === id) {
      updateModalButtons(id);
    }
    showToast(`Added "${item.title}" to My Applications.`, "success");
  }

  async function updateApplicationStatus(id, newStatus) {
    if (!APPLICATION_STATUSES.includes(newStatus)) return;
    const app = getApplication(id);
    if (!app) return;

    if (isCloudConfigured() && state.authUser) {
      const res = await window.InternTrackDB.updateApplication(state.authUser.id, id, { status: newStatus });
      if (!res.ok) {
        showToast(res.error || "Could not update status.", "danger");
        renderApplicationsView();
        return;
      }
    }

    app.status = newStatus;
    if (!state.authUser) safeWriteStorage(STORAGE_KEYS.applications, state.applications);
    renderApplicationsView();
    showToast(`Updated status to "${newStatus}".`, "success");
  }

  let noteSyncTimer = null;
  function updateApplicationNote(id, noteText, immediate) {
    const app = getApplication(id);
    if (!app) return;
    const cleaned = String(noteText || "").trim().slice(0, 1000);
    app.notes = cleaned;

    if (isCloudConfigured() && state.authUser) {
      window.clearTimeout(noteSyncTimer);
      const sync = () => {
        window.InternTrackDB.updateApplication(state.authUser.id, id, { notes: cleaned });
      };
      if (immediate) sync();
      else noteSyncTimer = window.setTimeout(sync, 600);
      return;
    }

    safeWriteStorage(STORAGE_KEYS.applications, state.applications);
  }

  async function removeApplication(id) {
    const item = INTERNSHIP_MAP.get(id);

    if (isCloudConfigured() && state.authUser) {
      const res = await window.InternTrackDB.deleteApplication(state.authUser.id, id);
      if (!res.ok) {
        showToast(res.error || "Could not remove application.", "danger");
        return;
      }
    }

    state.applications = state.applications.filter((a) => a.id !== id);
    if (!state.authUser) safeWriteStorage(STORAGE_KEYS.applications, state.applications);
    updateHeaderCounters();
    refreshActiveViews();
    if (state.activeModalInternshipId === id) {
      updateModalButtons(id);
    }
    showToast(`Removed "${item ? item.title : "internship"}" from tracker.`, "warning");
  }

  function renderApplicationsView() {
    const statsRow = document.getElementById("app-stats-row");
    const filterBar = document.getElementById("app-status-filters");
    const list = document.getElementById("applications-list");
    const empty = document.getElementById("applications-empty");
    const emptyTitle = document.getElementById("applications-empty-title");
    const emptyText = document.getElementById("applications-empty-text");

    if (!statsRow || !filterBar || !list || !empty) return;

    // Status stats
    statsRow.innerHTML = "";
    const counts = { Total: state.applications.length };
    APPLICATION_STATUSES.forEach((status) => {
      counts[status] = state.applications.filter((a) => a.status === status).length;
    });

    Object.entries(counts).forEach(([label, val]) => {
      const card = el("div", "app-stat-card");
      card.appendChild(el("div", "stat-label", label));
      card.appendChild(el("div", "stat-value", String(val)));
      statsRow.appendChild(card);
    });

    // Status filter pills
    filterBar.innerHTML = "";
    ["All", ...APPLICATION_STATUSES].forEach((status) => {
      const count = status === "All" ? state.applications.length : counts[status];
      const pill = el(
        "button",
        `status-pill-btn${state.appStatusFilter === status ? " active" : ""}`,
        `${status} (${count})`
      );
      pill.type = "button";
      pill.addEventListener("click", () => {
        state.appStatusFilter = status;
        renderApplicationsView();
      });
      filterBar.appendChild(pill);
    });

    // Filtered list
    const filteredApps = state.applications.filter((app) => {
      if (!INTERNSHIP_MAP.has(app.id)) return false;
      if (state.appStatusFilter === "All") return true;
      return app.status === state.appStatusFilter;
    });

    list.innerHTML = "";
    if (filteredApps.length === 0) {
      list.hidden = true;
      empty.hidden = false;
      if (state.applications.length > 0 && state.appStatusFilter !== "All") {
        if (emptyTitle) emptyTitle.textContent = `No "${state.appStatusFilter}" applications`;
        if (emptyText) emptyText.textContent = "Try selecting another status filter above to see your tracked internships.";
      } else {
        if (emptyTitle) emptyTitle.textContent = "No applications tracked yet";
        if (emptyText) emptyText.textContent = 'Open any internship listing and click "Apply Now" to add it to your personal tracker with today\'s date.';
      }
      return;
    }

    empty.hidden = true;
    list.hidden = false;

    filteredApps.forEach((app) => {
      const item = INTERNSHIP_MAP.get(app.id);
      if (!item) return;

      const card = el("article", "application-card");

      const main = el("div", "application-main");
      const logo = el("div", "company-badge", item.logoCode);
      logo.style.backgroundColor = item.logoBg || "#0f294a";
      logo.setAttribute("aria-hidden", "true");

      const info = el("div", "application-info");
      info.appendChild(el("h3", "", item.title));
      info.appendChild(el("p", "card-company", `${item.company} · ${item.domain}`));

      const meta = el("div", "application-meta");
      meta.appendChild(el("span", "", `Applied: ${formatDate(app.appliedDate)}`));
      meta.appendChild(el("span", "", `${item.location} (${item.workMode})`));
      meta.appendChild(el("span", "", formatStipend(item)));
      info.appendChild(meta);

      main.appendChild(logo);
      main.appendChild(info);

      // Controls
      const controls = el("div", "application-controls");
      const statusSlug = app.status.replace(/\s+/g, "-");
      controls.appendChild(el("span", `status-badge status-${statusSlug}`, app.status));

      const statusSelect = el("select", "form-control form-control-sm");
      statusSelect.setAttribute("aria-label", `Change status for ${item.title}`);
      APPLICATION_STATUSES.forEach((st) => {
        const opt = document.createElement("option");
        opt.value = st;
        opt.textContent = st;
        opt.selected = st === app.status;
        statusSelect.appendChild(opt);
      });
      statusSelect.addEventListener("change", () => {
        updateApplicationStatus(item.id, statusSelect.value);
      });
      controls.appendChild(statusSelect);

      const btnRow = el("div", "application-btn-row");
      const viewBtn = el("button", "btn btn-outline btn-sm", "Details");
      viewBtn.type = "button";
      viewBtn.addEventListener("click", () => openDetailsModal(item.id, viewBtn));

      const removeBtn = el("button", "btn btn-ghost btn-sm", "Remove");
      removeBtn.type = "button";
      removeBtn.addEventListener("click", () => {
        openConfirmModal(
          "Remove Application",
          `Remove "${item.title}" from your personal application tracker?`,
          () => removeApplication(item.id)
        );
      });
      btnRow.appendChild(viewBtn);
      btnRow.appendChild(removeBtn);
      controls.appendChild(btnRow);

      // Notes row
      const notesRow = el("div", "application-notes-row");
      const notesLabel = el("label", "", "Personal Notes:");
      notesLabel.setAttribute("for", `note-${item.id}`);
      const notesInput = el("input", "form-control form-control-sm");
      notesInput.type = "text";
      notesInput.id = `note-${item.id}`;
      notesInput.maxLength = 300;
      notesInput.placeholder = "Add interview dates, follow-up reminders, or prep notes...";
      notesInput.value = app.notes || "";
      notesInput.addEventListener("input", () => {
        updateApplicationNote(item.id, notesInput.value);
      });

      const saveNoteBtn = el("button", "btn btn-outline btn-sm", "Save Note");
      saveNoteBtn.type = "button";
      saveNoteBtn.addEventListener("click", () => {
        updateApplicationNote(item.id, notesInput.value);
        showToast("Application note saved locally.", "success");
      });

      notesRow.appendChild(notesLabel);
      notesRow.appendChild(notesInput);
      notesRow.appendChild(saveNoteBtn);

      card.appendChild(main);
      card.appendChild(controls);
      card.appendChild(notesRow);
      list.appendChild(card);
    });
  }

  /* ==================== Internship Details Modal ==================== */
  function addRecentlyViewed(id) {
    state.recentIds = [id, ...state.recentIds.filter((r) => r !== id)].slice(0, 6);
    safeWriteStorage(STORAGE_KEYS.recent, state.recentIds);
  }

  function updateModalButtons(id) {
    const saveBtn = document.getElementById("modal-save-btn");
    const applyBtn = document.getElementById("modal-apply-btn");

    if (saveBtn) {
      const saved = isSaved(id);
      saveBtn.className = `btn ${saved ? "btn-blue" : "btn-outline"}`;
      saveBtn.innerHTML = "";
      saveBtn.appendChild(createIconSpan("bookmark"));
      saveBtn.appendChild(el("span", "", saved ? "Saved" : "Save Internship"));
    }

    if (applyBtn) {
      const existing = getApplication(id);
      if (existing) {
        applyBtn.className = "btn btn-applied";
        applyBtn.disabled = true;
        applyBtn.innerHTML = "";
        applyBtn.appendChild(createIconSpan("check-circle"));
        applyBtn.appendChild(el("span", "", `Applied (${existing.status})`));
      } else {
        applyBtn.className = "btn btn-primary";
        applyBtn.disabled = false;
        applyBtn.innerHTML = "";
        applyBtn.appendChild(createIconSpan("check-circle"));
        applyBtn.appendChild(el("span", "", "Apply Now"));
      }
    }
  }

  function openDetailsModal(id, triggerEl) {
    const item = INTERNSHIP_MAP.get(id);
    const modal = document.getElementById("details-modal");
    if (!item || !modal) return;

    state.activeModalInternshipId = id;
    state.lastFocusedElement = triggerEl || document.activeElement;
    addRecentlyViewed(id);

    const logoEl = document.getElementById("modal-logo");
    const titleEl = document.getElementById("modal-title");
    const companyEl = document.getElementById("modal-company");
    const bodyEl = document.getElementById("modal-body");

    if (logoEl) {
      logoEl.textContent = item.logoCode;
      logoEl.style.backgroundColor = item.logoBg || "#0f294a";
    }
    if (titleEl) titleEl.textContent = item.title;
    if (companyEl) companyEl.textContent = `${item.company} · ${item.domain}`;

    if (bodyEl) {
      bodyEl.innerHTML = "";

      // Meta grid
      const metaGrid = el("div", "modal-meta-grid");
      const metaFields = [
        { label: "Monthly Stipend", value: formatStipend(item) },
        { label: "Duration", value: item.durationLabel },
        { label: "Work Location", value: item.location },
        { label: "Work Mode", value: item.workMode },
        { label: "Compensation", value: item.isPaid ? "Paid" : "Unpaid" },
        { label: "Application Deadline", value: formatDate(item.deadline) }
      ];
      metaFields.forEach((field) => {
        const box = el("div", "modal-meta-box");
        box.appendChild(el("div", "modal-meta-label", field.label));
        box.appendChild(el("div", "modal-meta-value", field.value));
        metaGrid.appendChild(box);
      });
      bodyEl.appendChild(metaGrid);

      // Tracker note callout
      const notice = el("div", "callout-info compact-callout");
      notice.style.marginTop = "0";
      notice.style.marginBottom = "20px";
      notice.appendChild(createIconSpan("info"));
      const noticeText = el("div");
      noticeText.appendChild(el("strong", "", "Personal Application Tracker"));
      noticeText.appendChild(
        el(
          "p",
          "",
          'Clicking "Apply Now" records this role in your personal LocalStorage tracker. It does not send an application to a real employer.'
        )
      );
      notice.appendChild(noticeText);
      bodyEl.appendChild(notice);

      // Full description
      const descSec = el("div", "modal-section");
      descSec.appendChild(el("h3", "", "About the Internship"));
      descSec.appendChild(el("p", "", item.description));
      bodyEl.appendChild(descSec);

      // Responsibilities
      const respSec = el("div", "modal-section");
      respSec.appendChild(el("h3", "", "Responsibilities"));
      const respList = el("ul", "modal-list");
      item.responsibilities.forEach((r) => respList.appendChild(el("li", "", r)));
      respSec.appendChild(respList);
      bodyEl.appendChild(respSec);

      // Eligibility
      const eligSec = el("div", "modal-section");
      eligSec.appendChild(el("h3", "", "Eligibility Criteria"));
      const eligList = el("ul", "modal-list");
      item.eligibility.forEach((e) => eligList.appendChild(el("li", "", e)));
      eligSec.appendChild(eligList);
      bodyEl.appendChild(eligSec);

      // Skills
      const skillsSec = el("div", "modal-section");
      skillsSec.appendChild(el("h3", "", "Required Skills"));
      const chips = el("div", "skill-chips");
      chips.style.marginBottom = "0";
      item.skills.forEach((s) => chips.appendChild(el("span", "skill-chip", s)));
      skillsSec.appendChild(chips);
      bodyEl.appendChild(skillsSec);
    }

    updateModalButtons(id);

    modal.hidden = false;
    document.body.classList.add("modal-open");

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();

    if (state.currentView === "home") {
      renderRecentlyViewed();
    }
  }

  function closeDetailsModal() {
    const modal = document.getElementById("details-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activeModalInternshipId = null;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  /* ==================== Confirmation Modal ==================== */
  function openConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById("confirm-modal");
    const titleEl = document.getElementById("confirm-modal-title");
    const textEl = document.getElementById("confirm-modal-text");
    if (!modal) return;

    state.confirmCallback = onConfirm;
    state.confirmLastFocused = document.activeElement;
    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = message;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    const okBtn = document.getElementById("confirm-ok-btn");
    if (okBtn) okBtn.focus();
  }

  function closeConfirmModal() {
    const modal = document.getElementById("confirm-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.confirmCallback = null;
    const detailsOpen = !document.getElementById("details-modal").hidden;
    if (!detailsOpen) document.body.classList.remove("modal-open");
    if (state.confirmLastFocused && typeof state.confirmLastFocused.focus === "function") {
      state.confirmLastFocused.focus();
      state.confirmLastFocused = null;
    }
  }

  /* ==================== Student Profile Logic ==================== */
  function renderProfileSkillPreview(skills) {
    const wrap = document.getElementById("profile-skills-preview");
    if (!wrap) return;
    wrap.innerHTML = "";
    skills.forEach((s) => wrap.appendChild(el("span", "skill-chip", s)));
  }

  function updateProfileAside() {
    const avatar = document.getElementById("profile-avatar-initials");
    const nameEl = document.getElementById("profile-preview-name");
    const metaEl = document.getElementById("profile-preview-meta");

    if (avatar) avatar.textContent = getInitials(state.profile.name);
    if (nameEl) nameEl.textContent = state.profile.name || "Student Profile";
    if (metaEl) {
      const parts = [];
      if (state.profile.degree) parts.push(state.profile.degree);
      if (state.profile.graduationYear) parts.push(`Class of ${state.profile.graduationYear}`);
      if (state.profile.preferredDomain) parts.push(state.profile.preferredDomain);
      metaEl.textContent = parts.length
        ? parts.join(" · ")
        : "Add your degree and preferred domain to unlock better recommendations.";
    }
  }

  function populateProfileForm() {
    const p = state.profile;
    const setVal = (id, val) => {
      const node = document.getElementById(id);
      if (node) node.value = val || "";
    };
    setVal("profile-name", p.name);
    setVal("profile-email", p.email);
    setVal("profile-college", p.college);
    setVal("profile-phone", p.phone);
    setVal("profile-degree", p.degree);
    setVal("profile-department", p.department);
    setVal("profile-year", p.graduationYear);
    setVal("profile-location", p.preferredLocation);
    setVal("profile-domain", p.preferredDomain);
    setVal("profile-skills", p.skills.join(", "));
    renderProfileSkillPreview(p.skills);
    updateProfileAside();
    clearFormErrors(["profile-name", "profile-email", "profile-college", "profile-degree", "profile-year"]);
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(`error-${inputId}`);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (err) err.textContent = message || "";
  }

  function clearFormErrors(ids) {
    ids.forEach((id) => setFieldError(id, ""));
  }

  async function handleProfileSubmit(event) {
    event.preventDefault();
    clearFormErrors(["profile-name", "profile-email", "profile-college", "profile-degree", "profile-year"]);

    const name = document.getElementById("profile-name").value.trim();
    const email = document.getElementById("profile-email").value.trim();
    const college = document.getElementById("profile-college").value.trim();
    const phoneEl = document.getElementById("profile-phone");
    const deptEl = document.getElementById("profile-department");
    const phone = phoneEl ? phoneEl.value.trim() : "";
    const department = deptEl ? deptEl.value.trim() : "";
    const degree = document.getElementById("profile-degree").value.trim();
    const yearRaw = document.getElementById("profile-year").value.trim();
    const preferredLocation = document.getElementById("profile-location").value;
    const preferredDomain = document.getElementById("profile-domain").value;
    const skills = parseSkills(document.getElementById("profile-skills").value);

    let hasError = false;
    if (name.length < 2) {
      setFieldError("profile-name", "Please enter your full name (at least 2 characters).");
      hasError = true;
    }
    if (!isValidEmail(email)) {
      setFieldError("profile-email", "Please enter a valid email address.");
      hasError = true;
    }
    if (yearRaw) {
      const y = Number(yearRaw);
      if (!Number.isInteger(y) || y < 2020 || y > 2035) {
        setFieldError("profile-year", "Enter a graduation year between 2020 and 2035.");
        hasError = true;
      }
    }

    if (hasError) {
      showToast("Please fix the highlighted profile fields.", "danger");
      return;
    }

    const updatedProfile = {
      ...sanitizeProfile({
        name,
        email,
        college,
        degree,
        graduationYear: yearRaw,
        skills,
        preferredDomain,
        preferredLocation
      }),
      phone,
      department
    };

    if (isCloudConfigured()) {
      if (!state.authUser) {
        promptSignIn("Please sign in to save your profile to Supabase.");
        return;
      }
      const res = await window.InternTrackDB.upsertProfile(state.authUser.id, updatedProfile);
      if (!res.ok) {
        showToast(res.error || "Could not save profile to Supabase.", "danger");
        return;
      }
      state.profile = updatedProfile;
      updateHeaderCounters();
      updateProfileAside();
      renderProfileSkillPreview(state.profile.skills);
      renderRecommendedSection();
      showToast("Student profile saved to Supabase.", "success");
      return;
    }

    state.profile = updatedProfile;
    safeWriteStorage(STORAGE_KEYS.profile, state.profile);
    updateHeaderCounters();
    updateProfileAside();
    renderProfileSkillPreview(state.profile.skills);
    renderRecommendedSection();
    showToast("Student profile saved to LocalStorage.", "success");
  }

  /* ==================== Contact Form Validation ==================== */
  function handleContactSubmit(event) {
    event.preventDefault();
    clearFormErrors(["contact-name", "contact-email", "contact-message"]);

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const feedback = document.getElementById("contact-feedback");

    if (feedback) feedback.hidden = true;

    let hasError = false;
    if (name.length < 2) {
      setFieldError("contact-name", "Please enter your name (at least 2 characters).");
      hasError = true;
    }
    if (!isValidEmail(email)) {
      setFieldError("contact-email", "Please enter a valid email address.");
      hasError = true;
    }
    if (message.length < 10) {
      setFieldError("contact-message", "Please enter a message of at least 10 characters.");
      hasError = true;
    }

    if (hasError) {
      showToast("Please fix the highlighted contact form fields.", "danger");
      return;
    }

    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = `Thank you, ${name}. Your form input passed validation, but because InternTrack has no backend connected, this message was NOT actually sent.`;
    }

    document.getElementById("contact-form").reset();
    showToast("Form validated locally (no message sent).", "success");
  }

  function refreshActiveViews() {
    if (state.currentView === "home") {
      renderHomeSections();
    } else if (state.currentView === "internships") {
      renderListings();
    } else if (state.currentView === "saved") {
      renderSavedView();
    } else if (state.currentView === "applications") {
      renderApplicationsView();
    }
  }

  /* ==================== Event Binding ==================== */
  function bindEvents() {
    // Delegated navigation clicks
    document.addEventListener("click", (event) => {
      const navTrigger = event.target.closest("[data-nav]");
      if (!navTrigger) return;
      const target = navTrigger.getAttribute("data-nav");
      if (!target || !VALID_VIEWS.includes(target)) return;
      event.preventDefault();
      navigateTo(target, { simulateLoading: target === "internships" });
    });

    // Hash change support (browser back/forward + GitHub Pages URLs)
    window.addEventListener("hashchange", () => {
      const hashView = window.location.hash.replace("#", "").toLowerCase();
      navigateTo(VALID_VIEWS.includes(hashView) ? hashView : "home", {
        updateHash: false
      });
    });

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Mobile nav toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    if (mobileMenuBtn) {
      mobileMenuBtn.addEventListener("click", () => {
        const nav = document.getElementById("primary-nav");
        const icon = document.getElementById("mobile-menu-icon");
        const isOpen = nav.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
        if (icon) {
          icon.innerHTML = "";
          icon.appendChild(createIconSpan(isOpen ? "x" : "menu"));
        }
      });
    }

    // Hero search form
    const heroSearchForm = document.getElementById("hero-search-form");
    if (heroSearchForm) {
      heroSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const input = document.getElementById("hero-search-input");
        state.filters.query = input ? input.value.trim() : "";
        syncFiltersToUI();
        navigateTo("internships", { simulateLoading: true });
      });
    }

    // Clear recent history
    const clearRecentBtn = document.getElementById("clear-recent-btn");
    if (clearRecentBtn) {
      clearRecentBtn.addEventListener("click", () => {
        state.recentIds = [];
        safeWriteStorage(STORAGE_KEYS.recent, []);
        renderRecentlyViewed();
        showToast("Recently viewed history cleared.", "warning");
      });
    }

    // Listing search input
    const listingSearch = document.getElementById("listing-search-input");
    if (listingSearch) {
      const handleListingSearch = () => {
        state.filters.query = listingSearch.value;
        const heroInput = document.getElementById("hero-search-input");
        if (heroInput) heroInput.value = listingSearch.value;
        renderListings();
      };
      listingSearch.addEventListener("input", handleListingSearch);
      listingSearch.addEventListener("search", handleListingSearch);
    }

    // Filters
    const filterBindings = [
      { id: "filter-domain", key: "domain" },
      { id: "filter-location", key: "location" },
      { id: "filter-stipend", key: "stipendRange" },
      { id: "filter-duration", key: "duration" },
      { id: "sort-select", key: "sortBy" }
    ];
    filterBindings.forEach(({ id, key }) => {
      const node = document.getElementById(id);
      if (!node) return;
      node.addEventListener("change", () => {
        state.filters[key] = node.value;
        renderListings();
      });
    });

    document.querySelectorAll('input[name="workMode"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = Array.from(
          document.querySelectorAll('input[name="workMode"]:checked')
        ).map((input) => input.value);
        state.filters.workModes = checked;
        renderListings();
      });
    });

    document.querySelectorAll('input[name="compensation"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = Array.from(
          document.querySelectorAll('input[name="compensation"]:checked')
        ).map((input) => input.value);
        state.filters.compensation = checked;
        renderListings();
      });
    });

    // Clear all filters
    const clearAll = () => {
      resetFiltersState();
      syncFiltersToUI();
      renderListings();
      showToast("All filters cleared.");
    };
    const clearFiltersBtn = document.getElementById("clear-filters-btn");
    const emptyResetBtn = document.getElementById("empty-reset-btn");
    if (clearFiltersBtn) clearFiltersBtn.addEventListener("click", clearAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", clearAll);

    // Mobile filters drawer
    const openFiltersBtn = document.getElementById("open-filters-btn");
    const closeFiltersBtn = document.getElementById("close-filters-btn");
    const applyMobileBtn = document.getElementById("apply-mobile-filters-btn");
    const filtersBackdrop = document.getElementById("filters-backdrop");
    if (openFiltersBtn) openFiltersBtn.addEventListener("click", openFiltersDrawer);
    if (closeFiltersBtn) closeFiltersBtn.addEventListener("click", closeFiltersDrawer);
    if (applyMobileBtn) applyMobileBtn.addEventListener("click", closeFiltersDrawer);
    if (filtersBackdrop) filtersBackdrop.addEventListener("click", closeFiltersDrawer);

    // Clear all saved internships
    const clearSavedBtn = document.getElementById("clear-saved-btn");
    if (clearSavedBtn) {
      clearSavedBtn.addEventListener("click", () => {
        openConfirmModal(
          "Clear Saved Internships",
          "Remove all bookmarked internships from your saved list?",
          () => {
            state.savedIds = [];
            safeWriteStorage(STORAGE_KEYS.saved, []);
            updateHeaderCounters();
            refreshActiveViews();
            showToast("Cleared all saved internships.", "warning");
          }
        );
      });
    }

    // Details modal actions
    const modal = document.getElementById("details-modal");
    const modalClose = document.getElementById("modal-close-btn");
    const modalCancel = document.getElementById("modal-cancel-btn");
    const modalSave = document.getElementById("modal-save-btn");
    const modalApply = document.getElementById("modal-apply-btn");

    if (modalClose) modalClose.addEventListener("click", closeDetailsModal);
    if (modalCancel) modalCancel.addEventListener("click", closeDetailsModal);
    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeDetailsModal();
      });
    }
    if (modalSave) {
      modalSave.addEventListener("click", () => {
        if (state.activeModalInternshipId) toggleSaveInternship(state.activeModalInternshipId);
      });
    }
    if (modalApply) {
      modalApply.addEventListener("click", () => {
        if (state.activeModalInternshipId) markAsApplied(state.activeModalInternshipId);
      });
    }

    // Confirmation modal actions
    const confirmModal = document.getElementById("confirm-modal");
    const confirmClose = document.getElementById("confirm-close-btn");
    const confirmCancel = document.getElementById("confirm-cancel-btn");
    const confirmOk = document.getElementById("confirm-ok-btn");

    if (confirmClose) confirmClose.addEventListener("click", closeConfirmModal);
    if (confirmCancel) confirmCancel.addEventListener("click", closeConfirmModal);
    if (confirmModal) {
      confirmModal.addEventListener("click", (event) => {
        if (event.target === confirmModal) closeConfirmModal();
      });
    }
    if (confirmOk) {
      confirmOk.addEventListener("click", () => {
        const cb = state.confirmCallback;
        closeConfirmModal();
        if (typeof cb === "function") cb();
      });
    }

    // Escape key closes active modal/drawer
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      const confirmEl = document.getElementById("confirm-modal");
      const detailsEl = document.getElementById("details-modal");
      if (confirmEl && !confirmEl.hidden) {
        closeConfirmModal();
      } else if (detailsEl && !detailsEl.hidden) {
        closeDetailsModal();
      } else {
        closeFiltersDrawer();
        closeMobileMenu();
      }
    });

    // Profile form
    const profileForm = document.getElementById("profile-form");
    const profileSkillsInput = document.getElementById("profile-skills");
    const resetProfileBtn = document.getElementById("reset-profile-btn");

    if (profileForm) profileForm.addEventListener("submit", handleProfileSubmit);
    if (profileSkillsInput) {
      profileSkillsInput.addEventListener("input", () => {
        renderProfileSkillPreview(parseSkills(profileSkillsInput.value));
      });
    }
    if (resetProfileBtn) {
      resetProfileBtn.addEventListener("click", () => {
        openConfirmModal(
          "Reset Student Profile",
          "Clear all saved profile details from LocalStorage?",
          () => {
            state.profile = sanitizeProfile(null);
            safeWriteStorage(STORAGE_KEYS.profile, state.profile);
            populateProfileForm();
            updateHeaderCounters();
            renderRecommendedSection();
            showToast("Student profile reset.", "warning");
          }
        );
      });
    }

    // Contact form
    const contactForm = document.getElementById("contact-form");
    if (contactForm) contactForm.addEventListener("submit", handleContactSubmit);
  }

  /* ==================== Cloud Sync Hooks ==================== */
  async function loadCloudInternships() {
    if (!isCloudConfigured()) return false;
    const res = await window.InternTrackDB.fetchInternships({ page: 1, pageSize: 100 });
    if (!res.ok || !Array.isArray(res.items) || res.items.length === 0) {
      state.usingCloudListings = false;
      showToast("Could not load live listings from Supabase. Showing sample fallback data.", "warning");
      return false;
    }
    state.usingCloudListings = true;
    setInternshipsData(res.items);
    return true;
  }

  async function setAuthenticatedUser(user) {
    state.authUser = user || null;
    if (!user) {
      state.savedIds = sanitizeSavedIds(safeReadStorage(STORAGE_KEYS.saved, []));
      state.applications = sanitizeApplications(safeReadStorage(STORAGE_KEYS.applications, []));
      state.profile = sanitizeProfile(safeReadStorage(STORAGE_KEYS.profile, null));
      updateHeaderCounters();
      populateProfileForm();
      refreshActiveViews();
      return;
    }

    if (!isCloudConfigured()) return;
    const [savedRes, appsRes, profRes] = await Promise.all([
      window.InternTrackDB.fetchSavedIds(user.id),
      window.InternTrackDB.fetchApplications(user.id),
      window.InternTrackDB.fetchProfile(user.id)
    ]);

    if (savedRes.ok) state.savedIds = savedRes.ids.filter((id) => INTERNSHIP_MAP.has(id));
    if (appsRes.ok) state.applications = appsRes.items.filter((a) => INTERNSHIP_MAP.has(a.id));
    if (profRes.ok && profRes.profile) {
      state.profile = sanitizeProfile({ ...profRes.profile });
      state.profile.phone = profRes.profile.phone || "";
      state.profile.department = profRes.profile.department || "";
    }

    updateHeaderCounters();
    populateProfileForm();
    refreshActiveViews();
  }

  window.InternTrackApp = {
    loadCloudInternships,
    setAuthenticatedUser,
    refreshActiveViews
  };

  /* ==================== Bootstrap ==================== */
  function init() {
    hydrateStaticIcons();
    applyTheme(state.theme);
    populateSelectOptions();
    syncFiltersToUI();
    updateHeaderCounters();
    populateProfileForm();
    renderHomeSections();
    bindEvents();

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    const startView = VALID_VIEWS.includes(initialHash) ? initialHash : "home";
    navigateTo(startView, { updateHash: false, scrollTop: false });

    if (isCloudConfigured()) {
      loadCloudInternships();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
