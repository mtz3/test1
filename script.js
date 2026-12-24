
(() => {
    const ready = () => {
        // Update copyright year
        const year = document.querySelector(".year");
        if (year) year.textContent = new Date().getFullYear();

        // Mobile navigation
        const menu = document.querySelector(".menu-toggle");
        const nav = document.querySelector(".navigation");

        if (menu && nav && !menu.dataset.bound) {
            menu.dataset.bound = "true";

            menu.addEventListener("click", () => {
                const open = nav.classList.toggle("open");

                menu.setAttribute("aria-expanded", String(open));
                menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            });

            nav.querySelectorAll("a").forEach(link => {
                link.addEventListener("click", () => {
                    nav.classList.remove("open");
                    menu.setAttribute("aria-expanded", "false");
                    menu.setAttribute("aria-label", "Open menu");
                });
            });
        }

        // Intro
        const intro = document.querySelector(".intro");
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let leaving = false;
        let touchStartY = 0;

        function unlockPage() {
            document.body.classList.remove("intro-active");
            document.documentElement.classList.remove("intro-active");

            document.body.style.removeProperty("overflow");
            document.body.style.removeProperty("height");
            document.documentElement.style.removeProperty("overflow");
            document.documentElement.style.removeProperty("height");

            window.scrollTo(0, 0);

            if (window.ScrollTrigger) {
                ScrollTrigger.refresh();
            }
        }

        function removeIntroListeners() {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("keydown", handleKeydown);
        }

        function finishIntro() {
            if (!intro || !intro.isConnected) return;

            intro.remove();
            removeIntroListeners();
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

                // Fallback if animation fails
                window.setTimeout(() => {
                    if (intro.isConnected) finishIntro();
                }, 1600);
            } else {
                finishIntro();
            }
        }

        function handleWheel(event) {
            if (event.deltaY > 0) {
                event.preventDefault();
                revealSite();
            }
        }

        function handleKeydown(event) {
            if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
                event.preventDefault();
                revealSite();
            }
        }

        if (intro) {
            document.body.classList.add("intro-active");
            document.documentElement.classList.add("intro-active");

            window.scrollTo(0, 0);

            if (typeof gsap !== "undefined" && !reducedMotion) {
                gsap.fromTo(".intro-mark",
                    {
                        opacity: 0,
                        scale: 0.94,
                        filter: "blur(8px)"
                    },
                    {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 1.4,
                        ease: "power3.out"
                    }
                );

                gsap.fromTo(".intro-bottom",
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 0.8,
                        delay: 0.5
                    }
                );
            } else {
                const mark = intro.querySelector(".intro-mark");
                const bottom = intro.querySelector(".intro-bottom");

                if (mark) mark.style.opacity = "1";
                if (bottom) bottom.style.opacity = "1";
            }

            window.addEventListener("wheel", handleWheel, {
                passive: false
            });

            intro.addEventListener("touchstart", event => {
                touchStartY = event.touches[0].clientY;
            }, { passive: true });

            intro.addEventListener("touchmove", event => {
                const currentY = event.touches[0].clientY;

                if (touchStartY - currentY > 12) {
                    event.preventDefault();
                    revealSite();
                }
            }, { passive: false });

            window.addEventListener("keydown", handleKeydown);
        }

        // Reveal animations
        if (typeof gsap === "undefined" || reducedMotion) {
            document.querySelectorAll(".reveal").forEach(element => {
                element.style.opacity = "1";
                element.style.transform = "none";
            });
            return;
        }

        if (window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);

            gsap.utils.toArray(".reveal").forEach(element => {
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

            if (document.querySelector(".hero-image") &&
                document.querySelector(".hero")) {
                gsap.to(".hero-image", {
                    scale: 1,
                    scrollTrigger: {
                        trigger: ".hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: 1
                    }
                });
            }
        }
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ready, {
            once: true
        });
    } else {
        ready();
    }
})();
