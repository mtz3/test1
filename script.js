
(() => {
    const ready = () => {

        // =========================================
        // COPYRIGHT YEAR
        // =========================================

        const year = document.querySelector(".year");
        if (year) {
            year.textContent = new Date().getFullYear();
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const isMobile = window.matchMedia(
            "(max-width: 760px), (pointer: coarse)"
        ).matches;


        // =========================================
        // MOBILE NAVIGATION
        // =========================================

        const menu = document.querySelector(".menu-toggle");
        const nav = document.querySelector(".navigation");

        if (menu && nav) {

            menu.addEventListener("click", () => {
                const open = nav.classList.toggle("open");

                menu.setAttribute("aria-expanded", String(open));
                menu.setAttribute(
                    "aria-label",
                    open ? "Close menu" : "Open menu"
                );
            });

            nav.querySelectorAll("a").forEach(link => {
                link.addEventListener("click", () => {
                    nav.classList.remove("open");
                    menu.setAttribute("aria-expanded", "false");
                    menu.setAttribute("aria-label", "Open menu");
                });
            });
        }


        // =========================================
        // INTRO SCREEN
        // =========================================

        const intro = document.querySelector(".intro");
        let leaving = false;

        function unlockPage() {

            document.documentElement.classList.remove("intro-active");
            document.body.classList.remove("intro-active");

            window.scrollTo(0, 0);

            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
        }

        function finishIntro() {

            if (intro && intro.isConnected) {
                intro.remove();
            }

            window.removeEventListener("wheel", handleIntroWheel);
            window.removeEventListener("keydown", handleIntroKeydown);

            unlockPage();
        }

        function revealSite() {

            if (!intro || leaving) return;

            leaving = true;

            if (typeof gsap !== "undefined" && !reducedMotion) {

                gsap.to(intro, {
                    yPercent: -100,
                    duration: 1.05,
                    ease: "power4.inOut",
                    onComplete: finishIntro
                });

                window.setTimeout(() => {
                    if (intro.isConnected) {
                        finishIntro();
                    }
                }, 1500);

            } else {
                finishIntro();
            }
        }

        function handleIntroWheel(event) {

            if (!intro || !intro.isConnected) return;

            if (event.deltaY > 0) {
                event.preventDefault();
                revealSite();
            }
        }

        function handleIntroKeydown(event) {

            if (
                ["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)
            ) {
                event.preventDefault();
                revealSite();
            }
        }

        if (intro) {

            document.documentElement.classList.add("intro-active");
            document.body.classList.add("intro-active");

            window.scrollTo(0, 0);

            window.addEventListener("wheel", handleIntroWheel, {
                passive: false
            });

            window.addEventListener("keydown", handleIntroKeydown);

            // Touch: swipe upwards to enter the website

            let touchStartY = 0;

            intro.addEventListener("touchstart", event => {
                touchStartY = event.touches[0].clientY;
            }, { passive: true });

            intro.addEventListener("touchmove", event => {

                const currentY = event.touches[0].clientY;

                if (touchStartY - currentY > 25) {
                    event.preventDefault();
                    revealSite();
                }

            }, { passive: false });
        }


        // =========================================
        // DESKTOP PRESENTATION-STYLE SCROLLING
        // MOBILE KEEPS NATIVE SCROLLING
        // =========================================

        if (!isMobile) {

            const sections = Array.from(
                document.querySelectorAll("main > section")
            );

            const footer = document.querySelector(".footer");

            if (footer) {
                sections.push(footer);
            }

            let locked = false;
            let unlockTimer;

            function nearestSectionIndex() {

                let closestIndex = 0;
                let closestDistance = Infinity;

                sections.forEach((section, index) => {

                    const distance = Math.abs(
                        section.getBoundingClientRect().top
                    );

                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestIndex = index;
                    }
                });

                return closestIndex;
            }

            function moveOneSection(direction) {

                if (locked || !sections.length) return;

                const currentIndex = nearestSectionIndex();

                const nextIndex = Math.max(
                    0,
                    Math.min(sections.length - 1, currentIndex + direction)
                );

                if (nextIndex === currentIndex) return;

                locked = true;

                const target = sections[nextIndex];

                if (target === footer) {

                    window.scrollTo({
                        top: document.documentElement.scrollHeight -
                            window.innerHeight,
                        behavior: reducedMotion ? "auto" : "smooth"
                    });

                } else {

                    target.scrollIntoView({
                        behavior: reducedMotion ? "auto" : "smooth",
                        block: "start"
                    });
                }

                window.clearTimeout(unlockTimer);

                unlockTimer = window.setTimeout(() => {
                    locked = false;
                }, reducedMotion ? 150 : 1150);
            }

            window.addEventListener("wheel", event => {

                if (intro && intro.isConnected) return;
                if (Math.abs(event.deltaY) < 12) return;

                event.preventDefault();

                moveOneSection(event.deltaY > 0 ? 1 : -1);

            }, { passive: false });
        }


        // =========================================
        // GSAP AVAILABILITY
        // =========================================

        if (
            typeof gsap === "undefined" ||
            reducedMotion
        ) {

            document.querySelectorAll(".reveal").forEach(element => {
                element.style.opacity = "1";
                element.style.transform = "none";
            });

            return;
        }

        if (!window.ScrollTrigger) return;

        gsap.registerPlugin(ScrollTrigger);


        // =========================================
        // TEXT SPLITTING
        // Splits text into individual words while
        // preserving existing HTML and emphasis.
        // =========================================

        function splitIntoWords(element) {

            if (element.dataset.wordsSplit === "true") {
                return Array.from(
                    element.querySelectorAll(".word-reveal")
                );
            }

            const walker = document.createTreeWalker(
                element,
                NodeFilter.SHOW_TEXT,
                {
                    acceptNode(node) {

                        if (!node.nodeValue.trim()) {
                            return NodeFilter.FILTER_REJECT;
                        }

                        if (
                            node.parentElement.closest(".word-reveal")
                        ) {
                            return NodeFilter.FILTER_REJECT;
                        }

                        return NodeFilter.FILTER_ACCEPT;
                    }
                }
            );

            const textNodes = [];

            while (walker.nextNode()) {
                textNodes.push(walker.currentNode);
            }

            textNodes.forEach(node => {

                const parts = node.nodeValue.split(/(\s+)/);
                const fragment = document.createDocumentFragment();

                parts.forEach(part => {

                    if (!part) return;

                    if (/^\s+$/.test(part)) {

                        fragment.appendChild(
                            document.createTextNode(part)
                        );

                    } else {

                        const word = document.createElement("span");

                        word.className = "word-reveal";
                        word.textContent = part;

                        word.style.display = "inline-block";
                        word.style.willChange = "transform, opacity, filter";

                        fragment.appendChild(word);
                    }
                });

                node.parentNode.replaceChild(fragment, node);
            });

            element.dataset.wordsSplit = "true";

            return Array.from(
                element.querySelectorAll(".word-reveal")
            );
        }


        // =========================================
        // CINEMATIC WORD REVEAL
        // =========================================

        function animateText(element, options = {}) {

            if (!element || element.dataset.animated === "true") {
                return;
            }

            const words = splitIntoWords(element);

            if (!words.length) return;

            element.dataset.animated = "true";

            const duration = options.duration || 0.7;
            const stagger = options.stagger || 0.035;
            const y = options.y || 24;

            gsap.set(words, {
                opacity: 0,
                y: y,
                filter: "blur(5px)"
            });

            gsap.to(words, {

                opacity: 1,
                y: 0,
                filter: "blur(0px)",

                duration: duration,
                stagger: stagger,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: element,
                    start: options.start || "top 88%",
                    once: true
                }
            });
        }


        // =========================================
        // TEXT ANIMATION TARGETS
        // =========================================

        // Hero eyebrow

        document.querySelectorAll(".hero .eyebrow").forEach(element => {

            animateText(element, {
                duration: 0.65,
                stagger: 0.025,
                y: 12,
                start: "top 95%"
            });
        });


        // Hero title — larger cinematic reveal

        document.querySelectorAll(".hero-title").forEach(element => {

            animateText(element, {
                duration: 0.9,
                stagger: 0.055,
                y: 45,
                start: "top 90%"
            });
        });


        // Hero description

        document.querySelectorAll(".hero-foot p").forEach(element => {

            animateText(element, {
                duration: 0.7,
                stagger: 0.025,
                y: 18
            });
        });


        // Section labels

        document.querySelectorAll(".section-label").forEach(element => {

            animateText(element, {
                duration: 0.6,
                stagger: 0.025,
                y: 12
            });
        });


        // Main section headings

        document.querySelectorAll(
            ".statement-copy h2, " +
            ".services-heading h2, " +
            ".approach-copy h2"
        ).forEach(element => {

            animateText(element, {
                duration: 0.85,
                stagger: 0.045,
                y: 32
            });
        });


        // Paragraphs

        document.querySelectorAll(
            ".body-copy, .approach-copy p"
        ).forEach(element => {

            animateText(element, {
                duration: 0.65,
                stagger: 0.018,
                y: 16
            });
        });


        // Service titles and descriptions

        document.querySelectorAll(
            ".service-item h3, .service-item p"
        ).forEach(element => {

            animateText(element, {
                duration: 0.6,
                stagger: 0.02,
                y: 18
            });
        });


        // Closing section — slower and more dramatic

        document.querySelectorAll(".closing h2").forEach(element => {

            animateText(element, {
                duration: 1,
                stagger: 0.065,
                y: 55,
                start: "top 85%"
            });
        });


        // Closing link

        document.querySelectorAll(".closing .text-link").forEach(element => {

            gsap.fromTo(element,

                {
                    opacity: 0,
                    y: 25
                },

                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        once: true
                    }
                }
            );
        });


        // =========================================
        // EXISTING REVEAL ELEMENTS
        // Keep support for existing .reveal classes.
        // =========================================

        gsap.utils.toArray(".reveal").forEach(element => {

            if (
                element.querySelector(".word-reveal") ||
                element.dataset.animated === "true"
            ) {
                return;
            }

            gsap.fromTo(element,

                {
                    y: 28,
                    opacity: 0
                },

                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    ease: "power2.out",

                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                }
            );
        });


        // =========================================
        // HERO IMAGE PARALLAX
        // =========================================

        const hero = document.querySelector(".hero");
        const heroImage = document.querySelector(".hero-image");

        if (hero && heroImage) {

            gsap.to(heroImage, {

                scale: 1,

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1
                }
            });
        }


        // =========================================
        // FOOTER REVEAL
        // =========================================

        const footer = document.querySelector(".footer");

        if (footer) {

            gsap.fromTo(
                footer.children,

                {
                    opacity: 0,
                    y: 22
                },

                {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    stagger: 0.12,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: footer,
                        start: "top 90%",
                        once: true
                    }
                }
            );
        }


        // =========================================
        // REFRESH SCROLLTRIGGER
        // =========================================

        window.addEventListener("load", () => {
            ScrollTrigger.refresh();
        });

        window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 1200);

        console.log("SURLA — cinematic text reveals enabled.");
    };


    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", ready, {
            once: true
        });

    } else {
        ready();
    }

})();
