
(() => {
    const ready = () => {
        const year = document.querySelector(".year");

        if (year) {
            year.textContent = new Date().getFullYear();
        }

        const menu = document.querySelector(".menu-toggle");
        const nav = document.querySelector(".navigation");

        if (menu && nav && !menu.dataset.bound) {
            menu.dataset.bound = "true";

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
                });
            });
        }

        const intro = document.querySelector(".intro");

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        let leaving = false;

        function revealSite() {
            if (!intro || leaving) return;

            leaving = true;

            if (typeof gsap !== "undefined" && !reducedMotion) {
                gsap.to(intro, {
                    yPercent: -100,
                    duration: 1.05,
                    ease: "power4.inOut",
                    onComplete: () => {
                        intro.remove();

                        if (window.ScrollTrigger) {
                            ScrollTrigger.refresh();
                        }
                    }
                });
            } else {
                intro.remove();
            }
        }

        if (intro) {
            // Keep the logo visible until the visitor scrolls.

            if (typeof gsap !== "undefined" && !reducedMotion) {
                gsap.fromTo(
                    ".intro-mark",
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

                gsap.fromTo(
                    ".intro-bottom",
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 0.8,
                        delay: 0.5
                    }
                );
            }

            // Mouse wheel scrolling
            window.addEventListener("wheel", revealSite, {
                passive: true,
                once: true
            });

            // iPhone and other touch devices
            window.addEventListener("touchmove", revealSite, {
                passive: true,
                once: true
            });

            // Keyboard navigation
            window.addEventListener("keydown", event => {
                if (
                    ["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)
                ) {
                    revealSite();
                }
            });
        }

        if (
            typeof gsap === "undefined" ||
            reducedMotion
        ) {
            document.querySelectorAll(".reveal").forEach(element => {
                element.style.opacity = 1;
                element.style.transform = "none";
            });

            return;
        }

        if (window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);

            gsap.utils.toArray(".reveal").forEach(element => {
                gsap.fromTo(
                    element,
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
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", ready, {
            once: true
        });
    } else {
        ready();
    }
})();
