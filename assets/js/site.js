(function () {
    "use strict";
    document.querySelectorAll("[data-year]").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
    var top = document.querySelector(".back-top");
    if (top) {
        var toggle = function () {
            top.hidden = window.scrollY < 400;
        };
        window.addEventListener("scroll", toggle, { passive: true });
        toggle();
        top.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "auto"
                    : "smooth",
            });
        });
    }
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
            var id = a.getAttribute("href");
            if (id.length < 2) return;
            var t = document.querySelector(id);
            if (t) {
                e.preventDefault();
                t.scrollIntoView({ behavior: "smooth" });
                history.pushState(null, "", id);
            }
        });
    });
    var nav = document.querySelector(".mx-nav"),
        menu = document.getElementById("navMenu");
    if (nav) {
        var f = function () {
            nav.classList.toggle("scrolled", window.scrollY > 10);
        };
        window.addEventListener("scroll", f, { passive: true });
        f();
    }
    if (menu && window.bootstrap) {
        var inst = function () {
            return bootstrap.Collapse.getOrCreateInstance(menu, {
                toggle: false,
            });
        };
        var close = function () {
            if (menu.classList.contains("show")) inst().hide();
        };
        menu.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", close);
        });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.classList.contains("show")) {
                close();
                var t = document.querySelector(".navbar-toggler");
                if (t) t.focus();
            }
        });
        document.addEventListener("click", function (e) {
            if (menu.classList.contains("show") && !nav.contains(e.target))
                close();
        });
    }
    var els = document.querySelectorAll(".reveal");
    if (
        !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        els.forEach(function (e) {
            e.classList.add("visible");
        });
    } else {
        var io = new IntersectionObserver(
            function (list) {
                list.forEach(function (en) {
                    if (en.isIntersecting) {
                        en.target.classList.add("visible");
                        io.unobserve(en.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
        );
        els.forEach(function (e) {
            io.observe(e);
        });
    }
    document.querySelectorAll(".btn").forEach(function (b) {
        b.addEventListener("keydown", function (e) {
            if (
                (e.key === " " || e.key === "Enter") &&
                b.tagName !== "BUTTON"
            ) {
                b.classList.add("active");
            }
        });
        b.addEventListener("keyup", function () {
            b.classList.remove("active");
        });
        b.addEventListener("blur", function () {
            b.classList.remove("active");
        });
        b.addEventListener("keydown", function (e) {
            if (e.key === " " && b.tagName === "A") {
                e.preventDefault();
                b.click();
            }
        });
    });
})();
