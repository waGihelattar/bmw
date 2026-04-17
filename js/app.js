(function () {
  const { cars } = window.VeloraData;
  const { addCreditsLink, setFooterYear, setupRevealAnimations, setupSecondaryNav, updateSearchParam } = window.VeloraSite;

  const grid = document.getElementById("car-grid");
  const emptyState = document.getElementById("empty-state");
  const resultsSummary = document.getElementById("results-summary");
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const vehiclesSection = document.getElementById("vehicles");

  function createCard(car) {
    return `
      <article class="car-card">
        <figure>
          <img src="${car.image}" alt="${car.name} ${car.model}" loading="lazy" decoding="async">
        </figure>
        <div class="car-card__content">
          <div class="card-meta">
            <span class="card-chip">${car.category}</span>
            <strong>${car.model}</strong>
          </div>
          <div>
            <h3>${car.name}</h3>
            <p>${car.shortDescription}</p>
          </div>
          <div class="car-card__actions">
            <a class="car-card__link" href="${car.page}">View Details</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderCars(filteredCars) {
    grid.innerHTML = filteredCars.map(createCard).join("");
    emptyState.classList.toggle("hidden", filteredCars.length !== 0);
  }

  function updateSummary(filteredCars, query) {
    if (!query) {
      resultsSummary.textContent = `${filteredCars.length} models available`;
      return;
    }

    const label = filteredCars.length === 1 ? "model matches" : "models match";
    resultsSummary.textContent = `${filteredCars.length} ${label} "${query}"`;
  }

  function filterCars(query) {
    const normalizedQuery = query.trim().toLowerCase();

    const filteredCars = normalizedQuery
      ? cars.filter((car) => {
        const searchableText = [
          car.name,
          car.model,
          car.category,
          car.shortDescription,
          car.description
        ].join(" ").toLowerCase();

        return searchableText.includes(normalizedQuery);
      })
      : cars;

    renderCars(filteredCars);
    updateSummary(filteredCars, query.trim());
    updateSearchParam(query);
  }

  function loadInitialSearch() {
    const query = new URLSearchParams(window.location.search).get("search") || "";

    if (query) {
      searchInput.value = query;
    }

    filterCars(query);
  }

  searchInput.addEventListener("input", (event) => {
    filterCars(event.target.value);
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterCars(searchInput.value);
    vehiclesSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  addCreditsLink();
  setFooterYear();
  setupRevealAnimations();
  setupSecondaryNav();
  loadInitialSearch();
}());
