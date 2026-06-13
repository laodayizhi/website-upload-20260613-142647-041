(function () {
  function ready(fn) {
    if (document.readyState !== "loading") {
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  ready(function () {
    var toggle = document.querySelector(".menu-toggle");
    var mobileNav = document.querySelector(".mobile-nav");
    if (toggle && mobileNav) {
      toggle.addEventListener("click", function () {
        mobileNav.classList.toggle("is-open");
      });
    }

    var slider = document.querySelector("[data-hero-slider]");
    if (slider) {
      var slides = Array.prototype.slice.call(slider.querySelectorAll(".hero-slide"));
      var dots = Array.prototype.slice.call(slider.querySelectorAll(".hero-dot"));
      var index = 0;
      var show = function (next) {
        index = next;
        slides.forEach(function (slide, i) {
          slide.classList.toggle("is-active", i === index);
        });
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === index);
        });
      };
      dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
          show(Number(dot.getAttribute("data-slide")) || 0);
        });
      });
      if (slides.length > 1) {
        window.setInterval(function () {
          show((index + 1) % slides.length);
        }, 5200);
      }
    }

    var searchInput = document.querySelector("[data-local-search]");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".filterable-grid .movie-card"));
    var chips = Array.prototype.slice.call(document.querySelectorAll(".filter-chips button"));
    var params = new URLSearchParams(window.location.search);
    var initialQuery = params.get("q") || "";

    function normalize(value) {
      return String(value || "").toLowerCase().replace(/\s+/g, "");
    }

    function applyFilter(value) {
      var keyword = normalize(value);
      cards.forEach(function (card) {
        var haystack = normalize([
          card.getAttribute("data-title"),
          card.getAttribute("data-tags"),
          card.getAttribute("data-region"),
          card.getAttribute("data-year"),
          card.textContent
        ].join(" "));
        card.classList.toggle("is-hidden-card", keyword && haystack.indexOf(keyword) === -1);
      });
    }

    if (searchInput && cards.length) {
      if (initialQuery) {
        searchInput.value = initialQuery;
        applyFilter(initialQuery);
      }
      searchInput.addEventListener("input", function () {
        applyFilter(searchInput.value);
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (item) {
          item.classList.remove("is-active");
        });
        chip.classList.add("is-active");
        var value = chip.getAttribute("data-filter") || "";
        if (searchInput) {
          searchInput.value = value;
        }
        applyFilter(value);
      });
    });
  });
})();
