// Replace with your Formspree endpoint to make the form real:
// https://formspree.io/f/xxxxxx
const FORMSPREE_URL = "https://formspree.io/f/meeajkyo";

// year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// active nav link highlight
(() => {
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".navlinks .navlink").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (href === path) link.classList.add("active");
    if (href === "products.html") {
      const productPages = [
        "retatrutide.html",
        "ghk-cu.html",
        "bpc-157.html",
        "ipamorelin.html",
        "tb-500.html",
        "semaglutide.html",
        "tirzepatide.html",
        "cjc-1295.html",
        "tesamorelin.html",
        "sermorelin.html",
        "aod-9604.html",
        "argireline.html",
        "matrixyl.html",
        "mk-677.html",
        "collagen-peptides.html",
        "pt-141.html",
        "epitalon.html",
        "thymosin-alpha-1.html",
        "selank.html",
        "semax.html",
        "mots-c.html",
        "dsip.html"
      ];
      if (productPages.includes(path)) link.classList.add("active");
    }
  });
})();

// mobile menu toggle
(() => {
  const btn = document.getElementById("menuBtn");
  const links = document.getElementById("navLinks");
  if (!btn || !links) return;

  const setOpen = (open) => {
    links.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  };

  btn.addEventListener("click", () => {
    const isOpen = links.classList.contains("open");
    setOpen(!isOpen);
  });
  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
})();

// products page filters
(() => {
  const productsGrid = document.querySelector(".products-grid");
  const filters = document.querySelector(".filters");
  if (!productsGrid || !filters) return;

  let cards = Array.from(productsGrid.querySelectorAll(".product-card"));
  const toolbarLabel = document.querySelector(".toolbar-label");
  const sortSelect = document.getElementById("sortSelect");
  const viewSelect = document.getElementById("viewSelect");
  const perPageSelect = document.getElementById("perPageSelect");
  const prevPage = document.getElementById("prevPage");
  const nextPage = document.getElementById("nextPage");
  const pageStatus = document.getElementById("pageStatus");
  const searchInput = document.getElementById("searchInput");
  let currentPage = 1;

  const getCheckedValues = (name) =>
    Array.from(filters.querySelectorAll(`input[name="${name}"]:checked`)).map((el) => el.value);

  const matchSet = (values, cardValue) => {
    if (!values.length) return true;
    return values.includes(cardValue);
  };

  const matchTests = (required, cardTests) => {
    if (!required.length) return true;
    return required.every((test) => cardTests.includes(test));
  };

  const applySort = () => {
    const mode = sortSelect?.value || "popularity";
    const sorted = [...cards].sort((a, b) => {
      if (mode === "name-asc") return a.dataset.name.localeCompare(b.dataset.name);
      if (mode === "name-desc") return b.dataset.name.localeCompare(a.dataset.name);
      return Number(a.dataset.popularity) - Number(b.dataset.popularity);
    });
    sorted.forEach((card) => productsGrid.appendChild(card));
    cards = sorted;
  };

  const applyView = () => {
    const view = viewSelect?.value || "grid";
    productsGrid.classList.toggle("list-view", view === "list");
  };

  const applyPagination = (filtered) => {
    const perPageValue = perPageSelect?.value || "12";
    const perPage = perPageValue === "all" ? filtered.length : Number(perPageValue);
    const totalPages = Math.max(1, Math.ceil(filtered.length / Math.max(perPage, 1)));

    if (currentPage > totalPages) currentPage = totalPages;
    const start = (currentPage - 1) * perPage;
    const end = perPageValue === "all" ? filtered.length : start + perPage;

    cards.forEach((card) => {
      card.style.display = "none";
    });
    filtered.slice(start, end).forEach((card) => {
      card.style.display = "";
    });

    if (pageStatus) {
      pageStatus.textContent = `Page ${currentPage} of ${totalPages}`;
    }
    if (prevPage) prevPage.disabled = currentPage <= 1 || perPageValue === "all";
    if (nextPage) nextPage.disabled = currentPage >= totalPages || perPageValue === "all";
  };

  const applyFilters = () => {
    const categories = getCheckedValues("category");
    const tests = getCheckedValues("tests");
    const query = (searchInput?.value || "").trim().toLowerCase();

    const filtered = cards.filter((card) => {
      const category = card.dataset.category || "";
      const testSet = (card.dataset.tests || "").split(",").filter(Boolean);
      const name = (card.dataset.name || "").toLowerCase();
      const text = (card.textContent || "").toLowerCase();

      return (
        matchSet(categories, category) &&
        matchTests(tests, testSet) &&
        (!query || name.includes(query) || text.includes(query))
      );
    });

    if (toolbarLabel) {
      toolbarLabel.textContent = `Results: ${filtered.length} peptides`;
    }
    applyPagination(filtered);
  };

  filters.addEventListener("change", applyFilters);
  sortSelect?.addEventListener("change", () => {
    applySort();
    currentPage = 1;
    applyFilters();
  });
  viewSelect?.addEventListener("change", applyView);
  perPageSelect?.addEventListener("change", () => {
    currentPage = 1;
    applyFilters();
  });
  prevPage?.addEventListener("click", () => {
    currentPage = Math.max(1, currentPage - 1);
    applyFilters();
  });
  nextPage?.addEventListener("click", () => {
    currentPage += 1;
    applyFilters();
  });
  searchInput?.addEventListener("input", () => {
    currentPage = 1;
    applyFilters();
  });
  applySort();
  applyView();
  applyFilters();
})();

// custom dropdowns
(() => {
  const dropdowns = Array.from(document.querySelectorAll("[data-dropdown]"));
  if (!dropdowns.length) return;

  const closeAll = () => dropdowns.forEach((drop) => drop.classList.remove("open"));

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector("[data-dropdown-toggle]");
    const menu = dropdown.querySelector("[data-dropdown-menu]");
    const label = dropdown.querySelector("[data-dropdown-label]");
    const input = dropdown.querySelector('input[type="hidden"]');
    if (!toggle || !menu || !label || !input) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains("open");
      closeAll();
      dropdown.classList.toggle("open", !isOpen);
      toggle.setAttribute("aria-expanded", (!isOpen).toString());
    });

    menu.querySelectorAll(".dropdown-option").forEach((option) => {
      option.addEventListener("click", () => {
        const value = option.getAttribute("data-value") || "";
        const text = option.textContent || "";
        input.value = value;
        input.dispatchEvent(new Event("change", { bubbles: true }));
        label.textContent = text;
        menu.querySelectorAll(".dropdown-option").forEach((el) => el.setAttribute("aria-selected", "false"));
        option.setAttribute("aria-selected", "true");
        dropdown.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  });

  document.addEventListener("click", closeAll);
})();

// contact form submit
(() => {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.querySelector('input[name="_gotcha"]')?.value) return;

    if (FORMSPREE_URL.includes("REPLACE_ME")) {
      statusEl.textContent = "Set FORMSPREE_URL to your Formspree endpoint.";
      return;
    }

    statusEl.textContent = "Sending...";

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!res.ok) throw new Error("failed");
      form.reset();
      statusEl.textContent = "Sent. We will get back to you soon.";
    } catch {
      statusEl.textContent = "Could not send. Check FORMSPREE_URL and try again.";
    }
  });
})();
