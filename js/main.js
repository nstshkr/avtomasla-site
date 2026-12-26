document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 700,
        once: true,
        offset: 60
      });
    }
  
    // Бесконечная лента брендов
    const brandsTrack = document.getElementById("brandsTrack");
    if (brandsTrack && typeof BRANDS !== "undefined") {
      const pills = BRANDS.map((b) => `<span class="brand-pill">${b}</span>`).join("");
      brandsTrack.innerHTML = `<div class="marquee-group">${pills}</div><div class="marquee-group">${pills}</div>`;
    }
  
    const grid = document.getElementById("productsGrid");
    const filterButtons = document.querySelectorAll(".category-filter-btn");
    const searchInput = document.getElementById("catalogSearch");
    const emptyState = document.getElementById("emptyState");
    const modalElement = document.getElementById("productModal");
    const modalBody = document.getElementById("productModalBody");
  
    let currentCategory = "all";
    let currentSearch = "";
    let bootstrapModal = null;
    if (modalElement && typeof bootstrap !== "undefined") {
      bootstrapModal = new bootstrap.Modal(modalElement);
    }
  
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
          <div class="product-card h-100 d-flex flex-column" data-product-id="${item.id}">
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
                <span class="btn btn-sm btn-outline-brand">Подробнее</span>
              </div>
            </div>
          </div>
        </div>`
        )
        .join("");
  
      // Клик по карточке товара -> модальное окно
      grid.querySelectorAll(".product-card").forEach((card) => {
        card.addEventListener("click", () => {
          const id = Number(card.dataset.productId);
          const product = PRODUCTS.find((p) => p.id === id);
          if (product) openProductModal(product);
        });
      });
    }
  
    function getBrandInfo(brandKey) {
      if (BRAND_DETAILS[brandKey]) return BRAND_DETAILS[brandKey];
      // Поиск по частичному совпадению (например, "MANN / Аналоги")
      const foundKey = Object.keys(BRAND_DETAILS).find((k) =>
        brandKey.toLowerCase().includes(k.toLowerCase())
      );
      if (foundKey) return BRAND_DETAILS[foundKey];
      return {
        country: "Россия / Европа",
        desc: "Качественный продукт для планового обслуживания автомобиля.",
        approvals: "API, ACEA, OEM-стандарты",
        cars: "Подбор по марке, модели и двигателю",
        volumes: "Уточняйте наличие по телефону"
      };
    }
  
    function openProductModal(product) {
      if (!modalBody || !bootstrapModal) return;
  
      const brandsList = product.brands && product.brands.length ? product.brands : [product.brand];
      let activeBrand = brandsList[0];
  
      function renderModalContent() {
        const info = getBrandInfo(activeBrand);
  
        modalBody.innerHTML = `
          <div class="row g-4">
            <div class="col-md-5">
              <div class="product-modal-img-wrap rounded-4 overflow-hidden bg-light">
                <img src="${product.image}" alt="${product.title}" class="w-100 h-100 object-fit-cover">
              </div>
            </div>
            <div class="col-md-7">
              <span class="badge bg-primary-subtle text-primary mb-2">${product.categoryName}</span>
              <h3 class="fw-bold mb-1">${product.title}</h3>
              <div class="text-uppercase small fw-bold text-brand-red mb-2">${activeBrand} • ${info.country}</div>
              <p class="text-muted mb-3">${product.specs}</p>
              <p class="product-fit mb-3"><strong>Кому подходит:</strong> ${product.fit}</p>
              <div class="d-flex align-items-center gap-3 mb-3">
                <span class="stock-label"><i class="bi bi-check-circle-fill me-1"></i>${product.inStock}</span>
              </div>
              <a href="tel:+79914114039" class="btn btn-brand-red w-100 mb-2">
                <i class="bi bi-telephone me-1"></i> Уточнить наличие: +7 (991) 411-40-39
              </a>
            </div>
          </div>
  
          <hr class="my-4">
  
          <!-- Описание выбранного бренда -->
          <div class="brand-info-box p-3 rounded-3 bg-light mb-4">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <h5 class="fw-bold mb-0">О бренде ${activeBrand}</h5>
              <span class="badge bg-white text-dark border">${info.country}</span>
            </div>
            <p class="mb-2"><strong>Описание:</strong> ${info.desc}</p>
            <p class="mb-2"><strong>Допуски / спецификации:</strong> ${info.approvals}</p>
            <p class="mb-2"><strong>Для каких авто:</strong> ${info.cars}</p>
            <p class="mb-0"><strong>Фасовка / варианты:</strong> ${info.volumes}</p>
          </div>
  
          <!-- Переключатель брендов внизу (как на маркетплейсе) -->
          <div class="small fw-semibold text-muted mb-2">Бренды в наличии в этой категории (нажмите для описания):</div>
          <div class="brand-switcher">
            ${brandsList
              .map((b) => {
                const bInfo = getBrandInfo(b);
                const isActive = b === activeBrand;
                return `
                  <button type="button" class="brand-switch-btn ${isActive ? "active" : ""}" data-brand="${b}">
                    <span class="brand-switch-name">${b}</span>
                    <span class="brand-switch-country">${bInfo.country}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        `;
  
        modalBody.querySelectorAll(".brand-switch-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeBrand = btn.dataset.brand;
            renderModalContent();
          });
        });
      }
  
      renderModalContent();
      bootstrapModal.show();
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