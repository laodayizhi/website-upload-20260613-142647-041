(function () {
    function ready(fn) {
        if (document.readyState !== "loading") {
            fn();
        } else {
            document.addEventListener("DOMContentLoaded", fn);
        }
    }

    ready(function () {
        var toggle = document.querySelector("[data-menu-toggle]");
        var nav = document.querySelector("[data-nav]");
        if (toggle && nav) {
            toggle.addEventListener("click", function () {
                nav.classList.toggle("is-open");
            });
        }

        var slides = Array.prototype.slice.call(document.querySelectorAll("[data-hero-slide]"));
        var dots = Array.prototype.slice.call(document.querySelectorAll("[data-hero-dot]"));
        var prev = document.querySelector("[data-hero-prev]");
        var next = document.querySelector("[data-hero-next]");
        var current = 0;
        var timer = null;

        function showSlide(index) {
            if (!slides.length) {
                return;
            }
            current = (index + slides.length) % slides.length;
            slides.forEach(function (slide, i) {
                slide.classList.toggle("is-active", i === current);
            });
            dots.forEach(function (dot, i) {
                dot.classList.toggle("is-active", i === current);
            });
        }

        function startHero() {
            if (timer) {
                clearInterval(timer);
            }
            if (slides.length > 1) {
                timer = setInterval(function () {
                    showSlide(current + 1);
                }, 5200);
            }
        }

        dots.forEach(function (dot, i) {
            dot.addEventListener("click", function () {
                showSlide(i);
                startHero();
            });
        });

        if (prev) {
            prev.addEventListener("click", function () {
                showSlide(current - 1);
                startHero();
            });
        }

        if (next) {
            next.addEventListener("click", function () {
                showSlide(current + 1);
                startHero();
            });
        }

        showSlide(0);
        startHero();

        document.querySelectorAll("img").forEach(function (img) {
            img.addEventListener("error", function () {
                var frame = img.closest(".poster-frame, .rank-cover, .detail-poster, .hero-slide");
                if (frame) {
                    frame.classList.add("image-error");
                }
            });
        });

        var filterInput = document.querySelector("[data-local-filter]");
        var yearSelect = document.querySelector("[data-year-filter]");
        var regionSelect = document.querySelector("[data-region-filter]");
        var cards = Array.prototype.slice.call(document.querySelectorAll("[data-card]"));
        var empty = document.querySelector("[data-empty]");

        function applyFilter() {
            if (!cards.length) {
                return;
            }
            var q = filterInput ? filterInput.value.trim().toLowerCase() : "";
            var y = yearSelect ? yearSelect.value : "";
            var r = regionSelect ? regionSelect.value : "";
            var shown = 0;
            cards.forEach(function (card) {
                var hay = [
                    card.getAttribute("data-title") || "",
                    card.getAttribute("data-genre") || "",
                    card.getAttribute("data-tags") || "",
                    card.getAttribute("data-region") || "",
                    card.getAttribute("data-year") || ""
                ].join(" ").toLowerCase();
                var matchQuery = !q || hay.indexOf(q) !== -1;
                var matchYear = !y || (card.getAttribute("data-year") || "") === y;
                var matchRegion = !r || (card.getAttribute("data-region") || "") === r;
                var visible = matchQuery && matchYear && matchRegion;
                card.style.display = visible ? "" : "none";
                if (visible) {
                    shown += 1;
                }
            });
            if (empty) {
                empty.classList.toggle("is-visible", shown === 0);
            }
        }

        [filterInput, yearSelect, regionSelect].forEach(function (el) {
            if (el) {
                el.addEventListener("input", applyFilter);
                el.addEventListener("change", applyFilter);
            }
        });
        applyFilter();
    });
})();
