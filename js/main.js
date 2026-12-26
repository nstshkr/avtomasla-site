document.addEventListener("DOMContentLoaded", () => {
    // Инициализация анимаций AOS
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 700,
        once: true,
        offset: 60
      })
        // Бесконечная лента брендов
        const brandsTrack = document.getElementById("brandsTrack");
        if (brandsTrack && typeof BRANDS !== "undefined") {
        const pills = BRANDS.map((b) => `<span class="brand-pill">${b}</span>`).join("");
        brandsTrack.innerHTML = `<div class="marquee-group">${pills}</div><div class="marquee-group">${pills}</div>`;
    };
    }
  
    const grid = document.getElementById("productsGrid");
    const filterButtons = document.querySelectorAll(".category-filter-btn");
    const searchInput = document.getElementById("catalogSearch");
    const emptyState = document.getElementById("emptyState");
  
    let currentCategory = "all";
    let currentSearch = "";
  
    function renderProducts() {
      if (!grid) return;
  
      const filtered = PRODUCTS.filter((item) => {
        const matchCategory =
          currentCategory === "all" || item.category === currentCategory;
        const query = currentSearch.trim().toLowerCase();
        const matchSearch =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.fit.toLowerCase().includes(query) ||
          item.specs.toLowerCase().includes(query);
  
        return matchCategory && matchSearch;
      });
  
      if (filtered.length === 0) {
        grid.innerHTML = "";
        if (emptyState) emptyState.classList.remove("d-none");
        return;
      }
  
      if (emptyState) emptyState.classList.add("d-none");
  
      grid.innerHTML = filtered
        .map(
          (item) => `
        <div class="col-sm-6 col-lg-4" data-aos="fade-up">
          <div class="product-card h-100 d-flex flex-column">
            <div class="product-img-wrap">
              <img src="${item.image}" alt="${item.title}" class="product-img" loading="lazy">
              <span class="product-badge">${item.categoryName}</span>
            </div>
            <div class="p-3 d-flex flex-column flex-grow-1">
              <div class="text-uppercase small fw-bold text-brand-red mb-1">${item.brand}</div>
              <h5 class="product-title mb-2">${item.title}</h5>
              <p class="product-specs mb-2">${item.specs}</p>
              <p class="product-fit mb-3"><strong>Кому подходит:</strong> ${item.fit}</p>
              <div class="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
                <span class="stock-label"><i class="bi bi-check-circle-fill me-1"></i>${item.inStock}</span>
                <a href="tel:+79000000000" class="btn btn-sm btn-outline-brand">Уточнить</a>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("");
    }
  
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderProducts();
      });
    });
  
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentSearch = e.target.value;
        renderProducts();
      });
    }
  
    // Кнопка быстрого поиска по марке авто (просто подставляет марку в поиск)
    const carForm = document.getElementById("carQuickForm");
    if (carForm) {
      carForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = document.getElementById("carBrandInput").value.trim();
        if (val) {
          currentCategory = "all";
          filterButtons.forEach((b) => {
            b.classList.toggle("active", b.dataset.category === "all");
          });
          currentSearch = val;
          if (searchInput) searchInput.value = val;
          renderProducts();
          document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  
    renderProducts();
  });