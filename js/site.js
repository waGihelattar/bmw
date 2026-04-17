(function () {
  function setupSecondaryNav() {
    const secondaryNav = document.getElementById("nav-secondary");

    if (!secondaryNav) {
      return;
    }

    let lastScrollY = window.scrollY;

    function getHideAfter() {
      return document.documentElement.scrollHeight * 0.05;
    }

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;

      if (currentScrollY > getHideAfter() && scrollingDown) {
        secondaryNav.classList.add("nav-secondary--hidden");
      } else {
        secondaryNav.classList.remove("nav-secondary--hidden");
      }

      lastScrollY = currentScrollY;
    });
  }

  function setupRevealAnimations() {
    const revealItems = document.querySelectorAll("[data-reveal]");

    if (!revealItems.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  function setFooterYear() {
    const yearLabel = document.getElementById("year");

    if (yearLabel) {
      yearLabel.textContent = new Date().getFullYear();
    }
  }

  function addCreditsLink() {
    const footer = document.querySelector(".site-footer");
    const currentPath = window.location.pathname;
    const isCreditsPage = currentPath.includes("image-credits.html");

    if (!footer || footer.querySelector(".footer-link") || isCreditsPage) {
      return;
    }

    const inPagesDirectory = currentPath.includes("/pages/");
    const link = document.createElement("a");
    link.className = "footer-link";
    link.href = inPagesDirectory ? "image-credits.html" : "pages/image-credits.html";
    link.textContent = "Image Credits";
    footer.appendChild(link);
  }

  function updateSearchParam(value) {
    const nextUrl = new URL(window.location.href);

    if (value.trim()) {
      nextUrl.searchParams.set("search", value.trim());
    } else {
      nextUrl.searchParams.delete("search");
    }

    history.replaceState({}, "", nextUrl);
  }

  window.VeloraSite = {
    addCreditsLink,
    setFooterYear,
    setupRevealAnimations,
    setupSecondaryNav,
    updateSearchParam
  };
}());
