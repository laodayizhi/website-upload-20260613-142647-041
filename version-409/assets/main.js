(function () {
    function ready(callback) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", callback);
        } else {
            callback();
        }
    }

    ready(function () {
        var menuButton = document.querySelector("[data-mobile-menu-button]");
        var mobileMenu = document.querySelector("[data-mobile-menu]");

        if (menuButton && mobileMenu) {
            menuButton.addEventListener("click", function () {
                mobileMenu.classList.toggle("is-open");
            });
        }

        document.querySelectorAll("[data-hero]").forEach(function (hero) {
            var slides = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-slide]"));
            var dots = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-dot]"));
            var next = hero.querySelector("[data-hero-next]");
            var prev = hero.querySelector("[data-hero-prev]");
            var index = 0;
            var timer = null;

            function show(nextIndex) {
                if (!slides.length) {
                    return;
                }
                index = (nextIndex + slides.length) % slides.length;
                slides.forEach(function (slide, position) {
                    slide.classList.toggle("is-active", position === index);
                });
                dots.forEach(function (dot, position) {
                    dot.classList.toggle("is-active", position === index);
                });
            }

            function start() {
                if (timer) {
                    clearInterval(timer);
                }
                timer = setInterval(function () {
                    show(index + 1);
                }, 5000);
            }

            if (next) {
                next.addEventListener("click", function () {
                    show(index + 1);
                    start();
                });
            }

            if (prev) {
                prev.addEventListener("click", function () {
                    show(index - 1);
                    start();
                });
            }

            dots.forEach(function (dot, position) {
                dot.addEventListener("click", function () {
                    show(position);
                    start();
                });
            });

            show(0);
            start();
        });

        var searchParams = new URLSearchParams(window.location.search);
        var queryFromUrl = searchParams.get("q") || "";
        var searchInput = document.getElementById("siteSearch");

        if (searchInput && queryFromUrl) {
            searchInput.value = queryFromUrl;
        }

        document.querySelectorAll(".global-search-form").forEach(function (form) {
            form.addEventListener("submit", function (event) {
                var input = form.querySelector("input[name='q']");
                if (!input) {
                    return;
                }
                var value = input.value.trim();
                if (!value) {
                    return;
                }
                event.preventDefault();
                var action = form.getAttribute("action") || "search.html";
                window.location.href = action + "?q=" + encodeURIComponent(value);
            });
        });

        var filterList = document.querySelector("[data-filter-list]");
        var resultCount = document.querySelector("[data-result-count]");
        var typeFilter = document.getElementById("typeFilter");
        var yearFilter = document.getElementById("yearFilter");
        var regionFilter = document.getElementById("regionFilter");

        function applyFilters() {
            if (!filterList) {
                return;
            }

            var cards = Array.prototype.slice.call(filterList.children);
            var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
            var type = typeFilter ? typeFilter.value : "";
            var year = yearFilter ? yearFilter.value : "";
            var region = regionFilter ? regionFilter.value : "";
            var visible = 0;

            cards.forEach(function (card) {
                var text = card.getAttribute("data-search") || "";
                var cardType = card.getAttribute("data-type") || "";
                var cardYear = card.getAttribute("data-year") || "";
                var cardRegion = card.getAttribute("data-region") || "";
                var matched = true;

                if (query && text.indexOf(query) === -1) {
                    matched = false;
                }

                if (type && cardType.indexOf(type) === -1) {
                    matched = false;
                }

                if (year && cardYear.indexOf(year) === -1) {
                    matched = false;
                }

                if (region && cardRegion !== region) {
                    matched = false;
                }

                card.classList.toggle("is-hidden", !matched);
                if (matched) {
                    visible += 1;
                }
            });

            if (resultCount) {
                resultCount.textContent = visible + " 部影片";
            }
        }

        [searchInput, typeFilter, yearFilter, regionFilter].forEach(function (control) {
            if (control) {
                control.addEventListener("input", applyFilters);
                control.addEventListener("change", applyFilters);
            }
        });

        applyFilters();
    });
})();