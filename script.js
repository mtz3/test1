
/* =====================================================
   SURLA SPORTS MANAGEMENT
   ADVANCED CINEMATIC MOTION ENGINE
   Existing design preserved — movement expanded.
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------------------------
    // BASIC SETUP
    // -------------------------------------------------

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    // MOBILE NAVIGATION
    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );
        });

        mainNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation");
            });
        });
    }

    // -------------------------------------------------
    // ACCESSIBILITY AND LIBRARY CHECK
    // -------------------------------------------------

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined" ||
        reducedMotion
    ) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia("(max-width: 800px)").matches;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // -------------------------------------------------
    // LENIS — SMOOTH SCROLL
    // -------------------------------------------------

    let lenis = null;

    if (typeof Lenis !== "undefined") {

        lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.3,
            autoRaf: false
        });

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    // -------------------------------------------------
    // HERO — CINEMATIC INTRO
    // -------------------------------------------------

    const hero = document.querySelector(".hero");
    const heroImage = document.querySelector(".hero-image");
    const heroTitle = document.querySelector(".hero h1");

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power4.out"
        }
    });

    if (heroImage) {
        heroTimeline.fromTo(
            heroImage,
            {
                scale: 1.2
            },
            {
                scale: 1.05,
                duration: 2.4,
                ease: "power2.out"
            }
        );
    }

    if (hero) {
        heroTimeline.from(".hero .eyebrow", {
            opacity: 0,
            y: 25,
            duration: 0.8
        }, "-=1.6");
    }

    if (heroTitle) {
        heroTimeline.from(heroTitle, {
            opacity: 0,
            y: 100,
            clipPath: "inset(0 0 100% 0)",
            duration: 1.25
        }, "-=1.1");
    }

    if (document.querySelector(".hero-bottom")) {
        heroTimeline.from(".hero-bottom", {
            opacity: 0,
            y: 40,
            duration: 1
        }, "-=0.65");
    }

    if (document.querySelector(".vertical-note")) {
        heroTimeline.from(".vertical-note", {
            opacity: 0,
            x: 20,
            duration: 0.8
        }, "-=0.5");
    }

    if (document.querySelector(".hero-index")) {
        heroTimeline.from(".hero-index", {
            opacity: 0,
            y: 15,
            duration: 0.7
        }, "-=0.4");
    }

    // HERO IMAGE PARALLAX
    if (hero && heroImage) {

        gsap.to(heroImage, {
            yPercent: 22,
            scale: 1.17,
            ease: "none",
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 1.2
            }
        });
    }

    // HERO POINTER MOVEMENT — DESKTOP
    if (hero && heroImage && canHover && !isMobile) {

        const moveX = gsap.quickTo(heroImage, "x", {
            duration: 1.1,
            ease: "power3.out"
        });

        const moveY = gsap.quickTo(heroImage, "y", {
            duration: 1.1,
            ease: "power3.out"
        });

        hero.addEventListener("mousemove", (event) => {
            const rect = hero.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            moveX(x * -22);
            moveY(y * -16);
        });

        hero.addEventListener("mouseleave", () => {
            moveX(0);
            moveY(0);
        });
    }

    // -------------------------------------------------
    // GENERAL SECTION REVEALS
    // -------------------------------------------------

    const revealSelectors = [
        ".section-kicker",
        ".intro-copy",
        ".section-heading",
        ".approach-top",
        ".contact-main"
    ];

    revealSelectors.forEach((selector) => {

        gsap.utils.toArray(selector).forEach((element) => {

            gsap.from(element, {
                opacity: 0,
                y: 65,
                duration: 1.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    toggleActions: "play none none reverse"
                }
            });

        });
    });

    // -------------------------------------------------
    // ABOUT — DEPTH AND MOVEMENT
    // -------------------------------------------------

    const intro = document.querySelector(".intro");

    if (intro) {

        const introCopy = intro.querySelector(".intro-copy");
        const introStat = intro.querySelector(".intro-stat");

        if (introCopy) {
            gsap.from(introCopy, {
                x: -45,
                opacity: 0,
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: intro,
                    start: "top 78%"
                }
            });
        }

        if (introStat) {
            gsap.from(introStat, {
                x: 45,
                opacity: 0,
                scale: 0.85,
                duration: 1.2,
                ease: "back.out(1.4)",
                scrollTrigger: {
                    trigger: intro,
                    start: "top 78%"
                }
            });
        }

        gsap.to(intro, {
            y: -25,
            ease: "none",
            scrollTrigger: {
                trigger: intro,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        });
    }

    // -------------------------------------------------
    // SERVICES — STAGGERED ENTRANCE
    // -------------------------------------------------

    const serviceList = document.querySelector(".service-list");

    if (serviceList) {

        const serviceItems = gsap.utils.toArray(".service-item");

        gsap.from(serviceItems, {
            opacity: 0,
            x: 90,
            stagger: 0.17,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: serviceList,
                start: "top 82%"
            }
        });

        // SERVICE HOVER INTERACTIONS — DESKTOP
        if (canHover && !isMobile) {

            serviceItems.forEach((item) => {

                const arrow = item.querySelector(".service-arrow");

                item.addEventListener("mouseenter", () => {

                    gsap.to(item, {
                        x: 12,
                        duration: 0.4,
                        ease: "power3.out"
                    });

                    if (arrow) {
                        gsap.to(arrow, {
                            x: 5,
                            y: -5,
                            rotation: 0,
                            duration: 0.4,
                            ease: "power3.out"
                        });
                    }
                });

                item.addEventListener("mouseleave", () => {

                    gsap.to(item, {
                        x: 0,
                        duration: 0.5,
                        ease: "power3.out"
                    });

                    if (arrow) {
                        gsap.to(arrow, {
                            x: 0,
                            y: 0,
                            duration: 0.5,
                            ease: "power3.out"
                        });
                    }
                });

            });
        }
    }

    // -------------------------------------------------
    // APPROACH — IMAGE PARALLAX
    // -------------------------------------------------

    const approachVisual = document.querySelector(".approach-visual");
    const approachImage = document.querySelector(".approach-image");

    if (approachVisual && approachImage) {

        gsap.fromTo(
            approachImage,
            {
                scale: 1.2
            },
            {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: approachVisual,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.4
                }
            }
        );

        // HORIZONTAL IMAGE MOVEMENT
        gsap.to(approachImage, {
            xPercent: isMobile ? 2 : 5,
            ease: "none",
            scrollTrigger: {
                trigger: approachVisual,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        });

        // POINTER-RESPONSIVE IMAGE — DESKTOP
        if (canHover && !isMobile) {

            const imageX = gsap.quickTo(approachImage, "x", {
                duration: 1,
                ease: "power3.out"
            });

            const imageY = gsap.quickTo(approachImage, "y", {
                duration: 1,
                ease: "power3.out"
            });

            approachVisual.addEventListener("mousemove", (event) => {

                const rect = approachVisual.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                imageX(x * -18);
                imageY(y * -12);
            });

            approachVisual.addEventListener("mouseleave", () => {
                imageX(0);
                imageY(0);
            });
        }
    }

    // APPROACH IMAGE CONTENT
    const approachContent = document.querySelector(".approach-image-content");

    if (approachContent) {

        gsap.from(approachContent.children, {
            opacity: 0,
            y: 45,
            stagger: 0.16,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: approachVisual || approachContent,
                start: "top 75%"
            }
        });
    }

    // -------------------------------------------------
    // APPROACH PILLARS
    // -------------------------------------------------

    const pillars = gsap.utils.toArray(".approach-pillar");

    if (pillars.length) {

        gsap.from(pillars, {
            opacity: 0,
            y: 65,
            stagger: 0.2,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".approach-pillars",
                start: "top 85%"
            }
        });

        if (canHover && !isMobile) {

            pillars.forEach((pillar) => {

                pillar.addEventListener("mouseenter", () => {
                    gsap.to(pillar, {
                        y: -9,
                        duration: 0.4,
                        ease: "power3.out"
                    });
                });

                pillar.addEventListener("mouseleave", () => {
                    gsap.to(pillar, {
                        y: 0,
                        duration: 0.5,
                        ease: "power3.out"
                    });
                });

            });
        }
    }

    // -------------------------------------------------
    // CONTACT — DRAMATIC ENTRANCE
    // -------------------------------------------------

    const contact = document.querySelector(".contact");

    if (contact) {

        const contactTitle = contact.querySelector("h2");

        if (contactTitle) {
            gsap.from(contactTitle, {
                opacity: 0,
                y: 85,
                scale: 0.94,
                duration: 1.2,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: contact,
                    start: "top 75%"
                }
            });
        }

        gsap.from(".contact-email, .contact-side", {
            opacity: 0,
            y: 40,
            stagger: 0.18,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: contact,
                start: "top 65%"
            }
        });
    }

    // -------------------------------------------------
    // BUTTON INTERACTIONS
    // -------------------------------------------------

    if (canHover && !isMobile) {

        const buttons = gsap.utils.toArray(
            ".circle-link, .outline-button, .nav-contact, .text-link"
        );

        buttons.forEach((button) => {

            button.addEventListener("mouseenter", () => {
                gsap.to(button, {
                    y: -4,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            button.addEventListener("mouseleave", () => {
                gsap.to(button, {
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out"
                });
            });

        });
    }

    // -------------------------------------------------
    // SUBTLE SECTION DEPTH
    // -------------------------------------------------

    if (!isMobile) {

        gsap.utils.toArray(".section-pad").forEach((section) => {

            gsap.to(section, {
                backgroundPosition: "50% 55%",
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 2
                }
            });

        });
    }

    // -------------------------------------------------
    // SCROLL PROGRESS INDICATOR
    // -------------------------------------------------

    const progressBar = document.createElement("div");

    progressBar.setAttribute("aria-hidden", "true");

    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: #ff5a1f;
        transform: scaleX(0);
        transform-origin: left center;
        z-index: 9999;
        pointer-events: none;
    `;

    document.body.appendChild(progressBar);

    gsap.to(progressBar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "max",
            scrub: 0.25
        }
    });

    // -------------------------------------------------
    // REFRESH AND FINISH
    // -------------------------------------------------

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
    });

    console.log("SURLA — Advanced cinematic motion engine loaded.");

});
