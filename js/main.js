(function ($) {
    "use strict";

    // Dismiss preloader reliably on load and DOM ready fallback
    function hideLoader() {
        $("#loader").removeClass("show");
    }

    $(document).ready(function () {
        setTimeout(hideLoader, 150);
    });
    $(window).on("load", function () {
        setTimeout(hideLoader, 150);
    });
    setTimeout(hideLoader, 1200);

    // Optional WOW.js initialization if available
    if (typeof WOW === "function") {
        new WOW({ live: false }).init();
    }

    // Native IntersectionObserver scroll reveal (works reliably without external lib/wow)
    function initScrollReveal() {
        var targets = document.querySelectorAll(".reveal-item, .reveal-left, .reveal-right");
        if (!targets.length) return;

        if (!("IntersectionObserver" in window)) {
            targets.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        var observer = new IntersectionObserver(
            function (entries, obs) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var delay = parseInt(entry.target.getAttribute("data-reveal-delay") || "0", 10);
                        setTimeout(function () {
                            entry.target.classList.add("is-visible");
                        }, delay);
                        obs.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -30px 0px"
            }
        );

        targets.forEach(function (el) {
            observer.observe(el);
        });

        // Reveal items already inside viewport immediately
        function revealVisibleNow() {
            var vh = window.innerHeight || document.documentElement.clientHeight;
            targets.forEach(function (el) {
                var rect = el.getBoundingClientRect();
                if (rect.top < vh * 0.95) {
                    el.classList.add("is-visible");
                }
            });
        }

        setTimeout(revealVisibleNow, 120);
        $(window).on("scroll resize", revealVisibleNow);
    }

    // Typing effect on .typed-text
    function initTypewriter() {
        var el = document.querySelector(".typed-text");
        if (!el) return;

        var phrases = [
            "Software Developer, Product development, IT & Business Enthusiast",
            "Information Systems Master's Student & Researcher",
            "UI/UX Designer, Data Analyst & Startup Mentor"
        ];
        var phraseIdx = 0;
        var charIdx = phrases[0].length;
        var isDeleting = false;

        el.innerHTML = '<span class="typed-copy">' + phrases[0] + '</span><span class="typed-cursor">|</span>';
        var copyNode = el.querySelector(".typed-copy");

        function tick() {
            var current = phrases[phraseIdx];
            if (!isDeleting) {
                charIdx++;
                copyNode.textContent = current.slice(0, charIdx);
                if (charIdx === current.length) {
                    isDeleting = true;
                    setTimeout(tick, 2200);
                    return;
                }
                setTimeout(tick, 45);
            } else {
                charIdx--;
                copyNode.textContent = current.slice(0, charIdx);
                if (charIdx === 0) {
                    isDeleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(tick, 350);
                    return;
                }
                setTimeout(tick, 24);
            }
        }

        setTimeout(function () {
            isDeleting = true;
            tick();
        }, 2400);
    }

    // Scroll progress bar & back-to-top toggle
    function initScrollChrome() {
        var progressBar = document.getElementById("scrollProgress");
        var backToTop = $(".back-to-top");

        function updateScrollState() {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
            var docHeight = Math.max(
                document.documentElement.scrollHeight - window.innerHeight,
                1
            );
            var pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            if (progressBar) {
                progressBar.style.width = pct + "%";
            }
            if (scrollTop > 260) {
                backToTop.addClass("show");
            } else {
                backToTop.removeClass("show");
            }
        }

        $(window).on("scroll", updateScrollState);
        updateScrollState();

        backToTop.on("click", function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Portfolio category filter
    $("#portfolio-filter li").on("click", function () {
        $("#portfolio-filter li").removeClass("filter-active");
        $(this).addClass("filter-active");

        var filterVal = $(this).attr("data-filter");
        if (!filterVal || filterVal === "*") {
            $(".portfolio-container .portfolio-item").removeClass("is-hidden");
        } else {
            $(".portfolio-container .portfolio-item").each(function () {
                if ($(this).is(filterVal)) {
                    $(this).removeClass("is-hidden");
                } else {
                    $(this).addClass("is-hidden");
                }
            });
        }
    });

    // Interactive 7-color palette swatch switcher
    $(".color-dot").on("click", function () {
        var hex = $(this).attr("data-hex");
        if (hex) {
            document.documentElement.style.setProperty("--coral", hex);
            document.documentElement.style.setProperty("--rose", hex);
        }
    });

    $(document).ready(function () {
        initScrollReveal();
        initTypewriter();
        initScrollChrome();
    });
})(jQuery);

    // Compact Testimonial Switcher
    function initCompactTestimonials() {
        var pills = $("#testimonialPills .testimonial-pill-btn");
        var panels = $("#testimonialPanels .testimonial-panel");
        var counter = $("#testimonialCounter");
        if (!pills.length || !panels.length) return;

        var currentIdx = 0;
        var total = panels.length;

        function showTestimonial(idx) {
            currentIdx = ((idx % total) + total) % total;
            pills.removeClass("active");
            pills.eq(currentIdx).addClass("active");
            panels.removeClass("is-active");
            panels.eq(currentIdx).addClass("is-active");
            if (counter.length) {
                counter.text((currentIdx + 1) + " / " + total);
            }
        }

        pills.on("click", function () {
            var idx = parseInt($(this).attr("data-index"), 10);
            if (!isNaN(idx)) {
                showTestimonial(idx);
            }
        });

        $("#prevTestimonial").on("click", function () {
            showTestimonial(currentIdx - 1);
        });

        $("#nextTestimonial").on("click", function () {
            showTestimonial(currentIdx + 1);
        });

        showTestimonial(0);
    }

    $(document).ready(function () {
        initCompactTestimonials();
    });


    // Reliable Palette Swatch Switcher
    function applyPaletteColor(hex) {
        if (!hex) return;
        var root = document.documentElement;
        root.style.setProperty("--coral", hex);
        root.style.setProperty("--rose", hex);
        root.style.setProperty("--accent-primary", hex);
        root.style.setProperty("--accent-secondary", hex);
        root.style.setProperty("--accent-soft-bg", hex + "26");
        root.style.setProperty("--accent-border", hex + "66");

        // Also update key visible accents directly so it changes even across browsers/overrides
        $(".hero-text .typed-text, .section-header p, .client-simple-role").css("color", hex);
        $(".timeline-date, .info-tag").css({
            "color": hex,
            "border-color": hex + "55"
        });
        $(".btn-coral-pill, .back-to-top").css("background", hex);
    }

    $(document).on("click", ".color-dot", function (e) {
        e.preventDefault();
        var hex = $(this).attr("data-hex");
        $(".color-dot").removeClass("is-active");
        $(this).addClass("is-active");
        applyPaletteColor(hex);
    });

    $(document).on("click", "#toggleMoreClients", function () {
        var extra = $("#extraClientTestimonials");
        var isOpen = extra.hasClass("is-open");
        if (isOpen) {
            extra.removeClass("is-open");
            $(this).text("Lihat Testimoni Lainnya (1)");
        } else {
            extra.addClass("is-open");
            $(this).text("Sembunyikan Testimoni Lainnya");
        }
    });


    // v7 Theme Switcher & Dark/Light Mode Toggle
    var v7Themes = {
        olive: {
            cardBg: "linear-gradient(135deg, #3A442B 0%, #465134 55%, #374029 100%)",
            primary: "#687028",
            secondary: "#D06060",
            badgeBg: "#F4C63D",
            badgeColor: "#242124"
        },
        rose: {
            cardBg: "linear-gradient(135deg, #5A353B 0%, #6E4148 55%, #4A2B30 100%)",
            primary: "#D07880",
            secondary: "#D06060",
            badgeBg: "#F6ECEC",
            badgeColor: "#3A2226"
        },
        slate: {
            cardBg: "linear-gradient(135deg, #363A4E 0%, #434861 55%, #2B2E3F 100%)",
            primary: "#9898B0",
            secondary: "#809038",
            badgeBg: "#EFEFF5",
            badgeColor: "#242636"
        }
    };

    var v11GlobalThemes = {
        olive: {
            surfaceBg: "#FAF7F6",
            surfaceSoft: "#EFF2E3",
            surfaceAlt: "#F6ECEC",
            borderSoft: "rgba(104, 112, 40, 0.22)",
            accentDark: "#687028",
            accentMid: "#809038",
            accentCta: "#D06060",
            footerBg: "linear-gradient(135deg, #687028 0%, #4E5422 55%, #3A442B 100%)"
        },
        rose: {
            surfaceBg: "#FDF7F7",
            surfaceSoft: "#F9ECEE",
            surfaceAlt: "#F4E2E6",
            borderSoft: "rgba(184, 92, 106, 0.24)",
            accentDark: "#8F3D4B",
            accentMid: "#C46272",
            accentCta: "#C95366",
            footerBg: "linear-gradient(135deg, #6E3B44 0%, #522931 55%, #3B1D23 100%)"
        },
        slate: {
            surfaceBg: "#F7F8FC",
            surfaceSoft: "#ECEEF7",
            surfaceAlt: "#E5E8F4",
            borderSoft: "rgba(74, 82, 118, 0.22)",
            accentDark: "#3F4666",
            accentMid: "#67719E",
            accentCta: "#4D5B96",
            footerBg: "linear-gradient(135deg, #363A4E 0%, #2B2F42 55%, #222536 100%) #222536"
        }
    };

    function applyV7Theme(themeKey) {
        var t = v7Themes[themeKey] || v7Themes.olive;
        var g = v11GlobalThemes[themeKey] || v11GlobalThemes.olive;
        var isDark = $("body").hasClass("dark-mode");

        if (!isDark) {
            $(".hero-editorial-card").css("background", t.cardBg);
            document.documentElement.style.setProperty("--surface-bg", g.surfaceBg);
            document.documentElement.style.setProperty("--surface-olive", g.surfaceSoft);
            document.documentElement.style.setProperty("--surface-blush", g.surfaceAlt);
            document.documentElement.style.setProperty("--surface-lavender", g.surfaceSoft);
            document.documentElement.style.setProperty("--border-soft", g.borderSoft);
            document.documentElement.style.setProperty("--olive-dark", g.accentDark);
            document.documentElement.style.setProperty("--olive-leaf", g.accentMid);
            document.documentElement.style.setProperty("--coral", g.accentCta);
            document.documentElement.style.setProperty("--rose", g.accentMid);
        } else {
            document.documentElement.style.setProperty("--olive-dark", t.primary);
            document.documentElement.style.setProperty("--coral", t.secondary);
        }

        document.documentElement.style.setProperty("--theme-primary", t.primary);
        document.documentElement.style.setProperty("--theme-secondary", t.secondary);
        $(".hero-stamp-badge").css({
            "background": t.badgeBg,
            "color": t.badgeColor
        });
        $(".hero-cta-block, .btn-coral-pill, .back-to-top").css("background", isDark ? t.secondary : g.accentCta);
        $("#portfolio-filter li.filter-active, .btn-olive-pill").css({
            "background": isDark ? t.primary : g.accentDark,
            "border-color": isDark ? t.primary : g.accentDark
        });
    }

    $(document).on("click", ".theme-chip", function () {
        var key = $(this).attr("data-theme");
        $(".theme-chip").removeClass("is-active");
        $(this).addClass("is-active");
        applyV7Theme(key);
    });

    function syncModeLabel() {
        var isDark = $("body").hasClass("dark-mode");
        if (isDark) {
            $("#modeToggleIcon").removeClass("fa-moon").addClass("fa-sun");
            $("#modeToggleText").text("Light");
        } else {
            $("#modeToggleIcon").removeClass("fa-sun").addClass("fa-moon");
            $("#modeToggleText").text("Dark");
        }
    }

    $(document).on("click", "#modeToggleBtn", function () {
        $("body").toggleClass("dark-mode");
        syncModeLabel();
        var activeTheme = $(".theme-chip.is-active").attr("data-theme") || "olive";
        applyV7Theme(activeTheme);
    });

    // v9 Economical 2-item preview + full expand toggle
    function updatePortfolioPreviewState() {
        var container = $(".portfolio-container");
        var activeFilter = $("#portfolio-filter li.filter-active").attr("data-filter") || "*";
        var allItems = container.find(".portfolio-item");
        var matchingItems = (!activeFilter || activeFilter === "*")
            ? allItems
            : allItems.filter(activeFilter);

        allItems.removeClass("is-extra-preview");

        var isExpanded = container.hasClass("is-expanded");
        var btn = $("#togglePortfolioAll");

        if (!isExpanded && matchingItems.length > 2) {
            container.addClass("is-collapsed");
            matchingItems.each(function (idx) {
                if (idx >= 2) {
                    $(this).addClass("is-extra-preview");
                }
            });
            btn.show().text("Lihat Semua Portofolio (" + matchingItems.length + ")");
        } else {
            container.removeClass("is-collapsed");
            if (matchingItems.length > 2) {
                btn.show().text("Tampilkan Ringkas (2 Item)");
            } else {
                btn.hide();
            }
        }
    }

    $("#portfolio-filter li").off("click").on("click", function () {
        $("#portfolio-filter li").removeClass("filter-active");
        $(this).addClass("filter-active");

        var filterVal = $(this).attr("data-filter");
        if (!filterVal || filterVal === "*") {
            $(".portfolio-container .portfolio-item").removeClass("is-hidden");
        } else {
            $(".portfolio-container .portfolio-item").each(function () {
                if ($(this).is(filterVal)) {
                    $(this).removeClass("is-hidden");
                } else {
                    $(this).addClass("is-hidden");
                }
            });
        }
        updatePortfolioPreviewState();
    });

    $(document).on("click", "#togglePortfolioAll", function () {
        var container = $(".portfolio-container");
        container.toggleClass("is-expanded");
        updatePortfolioPreviewState();
    });

    $(document).ready(function () {
        applyV7Theme('olive');
        updatePortfolioPreviewState();
    });
