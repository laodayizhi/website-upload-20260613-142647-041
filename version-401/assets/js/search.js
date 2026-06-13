(function () {
    function ready(fn) {
        if (document.readyState !== "loading") {
            fn();
        } else {
            document.addEventListener("DOMContentLoaded", fn);
        }
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    ready(function () {
        var input = document.querySelector("[data-search-page-input]");
        var button = document.querySelector("[data-search-page-button]");
        var results = document.querySelector("[data-search-results]");
        var empty = document.querySelector("[data-search-empty]");
        var params = new URLSearchParams(window.location.search);
        var initial = params.get("q") || "";
        if (input) {
            input.value = initial;
        }

        function movieCard(movie) {
            var tags = (movie.tags || []).slice(0, 3).map(function (tag) {
                return "<span>" + escapeHtml(tag) + "</span>";
            }).join("");
            return "<article class=\"movie-card\">" +
                "<a class=\"poster-frame\" href=\"" + escapeHtml(movie.url) + "\"><img src=\"" + escapeHtml(movie.cover) + "\" alt=\"" + escapeHtml(movie.title) + "封面\" loading=\"lazy\"><span class=\"score\">" + escapeHtml(movie.rating) + "</span></a>" +
                "<div class=\"movie-card-body\"><div class=\"movie-meta-line\"><span>" + escapeHtml(movie.year) + "</span><span>" + escapeHtml(movie.region) + "</span><span>" + escapeHtml(movie.type) + "</span></div>" +
                "<h3><a href=\"" + escapeHtml(movie.url) + "\">" + escapeHtml(movie.title) + "</a></h3>" +
                "<p>" + escapeHtml(movie.oneLine) + "</p><div class=\"tag-row\">" + tags + "</div><a class=\"card-link\" href=\"" + escapeHtml(movie.url) + "\">立即观看</a></div></article>";
        }

        function runSearch() {
            if (!results) {
                return;
            }
            var query = input ? input.value.trim().toLowerCase() : "";
            var data = window.SEARCH_MOVIES || [];
            var matched = data.filter(function (movie) {
                if (!query) {
                    return true;
                }
                var hay = [movie.title, movie.year, movie.region, movie.type, movie.genre, (movie.tags || []).join(" ")].join(" ").toLowerCase();
                return hay.indexOf(query) !== -1;
            }).slice(0, 120);
            results.innerHTML = matched.map(movieCard).join("");
            if (empty) {
                empty.classList.toggle("is-visible", matched.length === 0);
            }
        }

        if (button) {
            button.addEventListener("click", runSearch);
        }
        if (input) {
            input.addEventListener("keydown", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    runSearch();
                }
            });
            input.addEventListener("input", runSearch);
        }
        runSearch();
    });
})();
