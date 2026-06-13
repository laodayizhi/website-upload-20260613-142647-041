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
        var menu = document.getElementById("mobile-menu");
        if (toggle && menu) {
            toggle.addEventListener("click", function () {
                var open = menu.classList.toggle("is-open");
                toggle.setAttribute("aria-expanded", open ? "true" : "false");
            });
        }

        var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
        var dots = Array.prototype.slice.call(document.querySelectorAll(".hero-dot"));
        var current = 0;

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

        dots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                showSlide(Number(dot.getAttribute("data-slide") || 0));
            });
        });

        if (slides.length > 1) {
            setInterval(function () {
                showSlide(current + 1);
            }, 5200);
        }

        var filterInput = document.querySelector("[data-page-filter]");
        if (filterInput) {
            var filterCards = Array.prototype.slice.call(document.querySelectorAll("[data-card-search]"));
            filterInput.addEventListener("input", function () {
                var value = filterInput.value.trim().toLowerCase();
                filterCards.forEach(function (card) {
                    var text = card.getAttribute("data-card-search") || "";
                    card.classList.toggle("hidden-by-filter", value && text.indexOf(value) === -1);
                });
            });
        }

        var params = new URLSearchParams(window.location.search);
        var query = params.get("q") || "";
        var searchInput = document.getElementById("search-page-input");
        var results = document.getElementById("search-results");
        var title = document.getElementById("search-title");
        var subtitle = document.getElementById("search-subtitle");

        if (searchInput && query) {
            searchInput.value = query;
        }

        if (results && typeof SITE_MOVIES !== "undefined" && query) {
            var key = query.trim().toLowerCase();
            var found = SITE_MOVIES.filter(function (movie) {
                return movie.search.indexOf(key) !== -1;
            }).slice(0, 120);

            if (title) {
                title.textContent = "搜索结果";
            }
            if (subtitle) {
                subtitle.textContent = found.length ? "以下影片与你的搜索关键词相关" : "没有找到完全匹配的影片，可以换一个关键词再试";
            }

            results.innerHTML = found.length ? found.map(function (movie) {
                return [
                    "<article class=\"movie-card standard\">",
                    "<a class=\"movie-poster\" href=\"./" + movie.url + "\" aria-label=\"" + escapeHtml(movie.title) + "\">",
                    "<img src=\"" + movie.cover + "\" alt=\"" + escapeHtml(movie.title) + "\" loading=\"lazy\">",
                    "<span class=\"poster-shade\"></span>",
                    "<span class=\"poster-badge\">" + escapeHtml(movie.year) + "</span>",
                    "<span class=\"poster-play\">▶</span>",
                    "</a>",
                    "<div class=\"movie-card-body\">",
                    "<div class=\"movie-meta-line\"><span>" + escapeHtml(movie.region) + "</span><span>" + escapeHtml(movie.type) + "</span></div>",
                    "<h2><a href=\"./" + movie.url + "\">" + escapeHtml(movie.title) + "</a></h2>",
                    "<p>" + escapeHtml(movie.oneLine) + "</p>",
                    "<div class=\"tag-row\">" + movie.tags.map(function (tag) { return "<span>" + escapeHtml(tag) + "</span>"; }).join("") + "</div>",
                    "</div>",
                    "</article>"
                ].join("");
            }).join("") : "<div class=\"empty-state\">没有找到相关影片</div>";
        }
    });

    function escapeHtml(value) {
        return String(value).replace(/[&<>\"]/g, function (match) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                "\"": "&quot;"
            }[match];
        });
    }
})();
