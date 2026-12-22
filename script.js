
/* =====================================================
   SURLA SPORTS MANAGEMENT
   CINEMATIC MOTION ENGINE
   iPhone Safari scroll optimisation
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

    const isMobile = window.matchMedia("(max-width: 800px)").matches;
    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    // -------------------------------------------------
    // MOBILE NAVIGATION
    // -------------------------------------------------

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
    // ACCESSIBILITY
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

    // -------------------------------------------------
    // LENIS — DESKTOP ONLY
    // IMPORTANT: iPhone uses native Safari scrolling.
    // -------------------------------------------------

    let lenis = null;

    if (!isMobile && typeof Lenis !== "undefined") {

        lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            autoRaf: true
        });

        lenis.on("scroll", ScrollTrigger.update);
    }

    // -------------------------------------------------
    // HERO INTRO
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
            { scale: isMobile ? 1.08 : 1.2 },
            {
                scale: 1.05,
                duration: isMobile ? 1.5 : 2.4,
                ease: "power2.out"
            }
        );
    }

    if (hero) {
        heroTimeline.from(".hero .eyebrow", {
            opacity: 0,
            y: 25,
            duration: 0.8
        }, "-=1.2");
    }

    if (heroTitle) {
        heroTimeline.from(heroTitle, {
            opacity: 0,
            y: isMobile ? 45 : 100,
            clipPath: "inset(0 0 100% 0)",
            duration: isMobile ? 0.85 : 1.25
        }, "-=0.9");
    }

    if (document.querySelector(".hero-bottom")) {
        heroTimeline.from(".hero-bottom", {
            opacity: 0,
            y: 30,
            duration: 0.8
        }, "-=0.5");
    }

    if (document.querySelector(".vertical-note")) {
        heroTimeline.from(".vertical-note", {
            opacity: 0,
            x: 20,
            duration: 0.8
        }, "-=0.4");
    }

    if (document.querySelector(".hero-index")) {
        heroTimeline.from(".hero-index", {
            opacity: 0,
            y: 15,
            duration: 0.7
        }, "-=0.4");
    }

    // -------------------------------------------------
    // DESKTOP HERO PARALLAX
    // -------------------------------------------------

    if (!isMobile && hero && heroImage) {

        gsap.to(heroImage, {
            yPercent: 18,
            scale: 1.15,
            ease: "none",
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 1.5
            }
        });
    }

    // -------------------------------------------------
    // DESKTOP POINTER MOVEMENT
    // -------------------------------------------------

    if (!isMobile && canHover && hero && heroImage) {

        const moveX = gsap.quickTo(heroImage, "x", {
            duration: 1,
            ease: "power3.out"
        });

        const moveY = gsap.quickTo(heroImage, "y", {
            duration: 1,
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
    // SECTION REVEALS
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
                y: isMobile ? 28 : 55,
                duration: isMobile ? 0.65 : 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: element,
                    start: "top 90%",
                    once: true
                }
            });
        });
    });

    // -------------------------------------------------
    // ABOUT SECTION
    // -------------------------------------------------

    const intro = document.querySelector(".intro");

    if (intro) {

        const introCopy = intro.querySelector(".intro-copy");
        const introStat = intro.querySelector(".intro-stat");

        if (introCopy) {
            gsap.from(introCopy, {
                x: isMobile ? 0 : -45,
                opacity: 0,
                y: isMobile ? 25 : 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: intro,
                    start: "top 85%",
                    once: true
                }
            });
        }

        if (introStat) {
            gsap.from(introStat, {
                x: isMobile ? 0 : 45,
                opacity: 0,
                scale: 0.9,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: intro,
                    start: "top 85%",
                    once: true
                }
            });
        }

        // Parallax only on desktop
        if (!isMobile) {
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
    }

    // -------------------------------------------------
    // SERVICES
    // -------------------------------------------------

    const serviceList = document.querySelector(".service-list");

    if (serviceList) {

        const serviceItems = gsap.utils.toArray(".service-item");

        gsap.from(serviceItems, {
            opacity: 0,
            x: isMobile ? 0 : 65,
            y: isMobile ? 20 : 0,
            stagger: isMobile ? 0.08 : 0.15,
            duration: isMobile ? 0.6 : 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: serviceList,
                start: "top 88%",
                once: true
            }
        });

        if (!isMobile && canHover) {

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
    // APPROACH IMAGE
    // -------------------------------------------------

    const approachVisual = document.querySelector(".approach-visual");
    const approachImage = document.querySelector(".approach-image");

    if (approachVisual && approachImage) {

        if (!isMobile) {

            gsap.fromTo(
                approachImage,
                { scale: 1.2 },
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

            gsap.to(approachImage, {
                xPercent: 5,
                ease: "none",
                scrollTrigger: {
                    trigger: approachVisual,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5
                }
            });
        }

        if (!isMobile && canHover) {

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

    // -------------------------------------------------
    // APPROACH CONTENT
    // -------------------------------------------------

    const approachContent = document.querySelector(
        ".approach-image-content"
    );

    if (approachContent) {

        gsap.from(approachContent.children, {
            opacity: 0,
            y: isMobile ? 20 : 40,
            stagger: 0.12,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: approachVisual || approachContent,
                start: "top 85%",
                once: true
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
            y: isMobile ? 25 : 60,
            stagger: isMobile ? 0.1 : 0.18,
            duration: isMobile ? 0.65 : 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".approach-pillars",
                start: "top 88%",
                once: true
            }
        });

        if (!isMobile && canHover) {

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
    // CONTACT SECTION
    // -------------------------------------------------

    const contact = document.querySelector(".contact");

    if (contact) {

        const contactTitle = contact.querySelector("h2");

        if (contactTitle) {
            gsap.from(contactTitle, {
                opacity: 0,
                y: isMobile ? 35 : 80,
                scale: isMobile ? 1 : 0.95,
                duration: 1,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: contact,
                    start: "top 85%",
                    once: true
                }
            });
        }

        gsap.from(".contact-email, .contact-side", {
            opacity: 0,
            y: 25,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: contact,
                start: "top 80%",
                once: true
            }
        });
    }

    // -------------------------------------------------
    // DESKTOP BUTTON INTERACTIONS
    // -------------------------------------------------

    if (!isMobile && canHover) {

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

    if (!isMobile) {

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

    } else {

        // Lightweight native scroll progress on phones
        let progressTicking = false;

        window.addEventListener("scroll", () => {

            if (progressTicking) return;

            progressTicking = true;

            window.requestAnimationFrame(() => {

                const maxScroll =
                    document.documentElement.scrollHeight - window.innerHeight;

                const progress = maxScroll > 0
                    ? window.scrollY / maxScroll
                    : 0;

                progressBar.style.transform = `scaleX(${progress})`;

                progressTicking = false;
            });

        }, { passive: true });
    }

    // -------------------------------------------------
    // REFRESH
    // -------------------------------------------------

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    console.log(
        isMobile
            ? "SURLA — Native mobile scrolling enabled."
            : "SURLA — Desktop cinematic scrolling enabled."
    );

});
