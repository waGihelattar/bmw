(function () {
  const { getCarBySlug } = window.VeloraData;
  const { addCreditsLink, setFooterYear, setupRevealAnimations, setupSecondaryNav } = window.VeloraSite;

  const slug = document.body.dataset.car;
  const car = getCarBySlug(slug);

  if (!car) {
    document.body.innerHTML = `
      <main class="shell" style="padding: 72px 0; color: white;">
        <h1 style="font-family: var(--font-display); margin-bottom: 16px;">Vehicle not found</h1>
        <p style="margin-bottom: 18px;">The requested vehicle page could not be loaded from the shared data file.</p>
        <a class="button" href="../index.html">Return Home</a>
      </main>
    `;
    return;
  }

  const detailTitle = document.getElementById("detail-title");
  const detailTagline = document.getElementById("detail-tagline");
  const detailDescription = document.getElementById("detail-description");
  const detailImage = document.getElementById("detail-image");
  const detailCategory = document.getElementById("detail-category");
  const quickSpecs = document.getElementById("quick-specs");
  const specGrid = document.getElementById("spec-grid");
  const storyText = document.getElementById("detail-story");
  const highlightList = document.getElementById("highlight-list");
  const gallery = document.getElementById("detail-gallery");
  const searchForm = document.getElementById("detail-search-form");
  const searchInput = document.getElementById("detail-search-input");

  document.title = `${car.name} ${car.model} | VELORA`;
  detailTitle.textContent = `${car.name} ${car.model}`;
  detailTagline.textContent = car.heroTagline;
  detailDescription.textContent = car.description;
  detailCategory.textContent = car.category;
  detailImage.src = car.image;
  detailImage.alt = `${car.name} ${car.model}`;
  storyText.textContent = car.story;

  quickSpecs.innerHTML = car.specs.slice(0, 3).map((spec) => `
    <article>
      <strong>${spec.value}</strong>
      <span>${spec.label}</span>
    </article>
  `).join("");

  specGrid.innerHTML = car.specs.map((spec) => `
    <article class="spec-card">
      <span>${spec.label}</span>
      <strong>${spec.value}</strong>
    </article>
  `).join("");

  highlightList.innerHTML = car.highlights.map((highlight) => `<li>${highlight}</li>`).join("");

  gallery.innerHTML = car.gallery.map((item) => `
    <article class="gallery-card">
      <figure>
        <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async">
      </figure>
      <span>Gallery</span>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    </article>
  `).join("");

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = searchInput.value.trim();
    const targetUrl = new URL("../index.html", window.location.href);

    if (value) {
      targetUrl.searchParams.set("search", value);
    }

    targetUrl.hash = "vehicles";
    window.location.href = targetUrl.toString();
  });

  addCreditsLink();
  setFooterYear();
  setupRevealAnimations();
  setupSecondaryNav();
}());
