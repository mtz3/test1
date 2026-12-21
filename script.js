
/* =====================================================
   SURLA SPORTS MANAGEMENT
   Cinematic Animation Engine
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // CHECK ANIMATION LIBRARIES
    // ================================================

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        console.error("GSAP or ScrollTrigger could not be loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        ScrollTrigger.refresh();
        return;
    }

    // ================================================
    // SMOOTH SCROLL — LENIS
    // ================================================

    let lenis = null;

    if (typeof Lenis !== "undefined") {

        lenis = new Lenis({
            duration: 1.15,
            smoothWheel: true,
            wheelMultiplier: 0.9,
            touchMultiplier: 1.5,
            autoRaf: false
        });

        lenis.on("scroll", ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    // ================================================
    // FOOTER YEAR
    // ================================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // ================================================
    // HERO INTRO
    // ================================================

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power4.out"
        }
    });

    heroTimeline
        .from(".hero-image", {
            scale: 1.18,
            duration: 2.2,
            ease: "power2.out"
        })
        .from(".hero-content .eyebrow", {
            opacity: 0,
            y: 25,
            duration: 0.8
        }, "-=1.5")
        .from(".hero h1", {
            opacity: 0,
            y: 90,
            duration: 1.2,
            clipPath: "inset(0 0 100% 0)"
        }, "-=0.5")
        .from(".hero-bottom", {
            opacity: 0,
            y: 35,
            duration: 0.9
        }, "-=0.6")
        .from(".vertical-note", {
            opacity: 0,
            duration: 0.8
        }, "-=0.5");

    // ================================================
    // HERO PARALLAX
    // ================================================

    if (document.querySelector(".hero-image")) {

        gsap.to(".hero-image", {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: 1
            }
        });

    }

    // ================================================
    // GENERAL REVEAL ANIMATIONS
    // ================================================

    const revealElements = gsap.utils.toArray(
        ".section-kicker, .intro-copy, .section-heading, .contact-main"
    );

    revealElements.forEach((element) => {

        gsap.from(element, {
            opacity: 0,
            y: 55,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                toggleActions: "play none none reverse"
            }
        });

    });

    // ================================================
    // ABOUT SECTION
    // ================================================

    if (document.querySelector(".intro-stat")) {

        gsap.from(".intro-stat", {
            opacity: 0,
            scale: 0.8,
            y: 35,
            duration: 1,
            ease: "back.out(1.5)",
            scrollTrigger: {
                trigger: ".intro",
                start: "top 75%"
            }
        });

    }

    // ================================================
    // SERVICES — STAGGERED REVEAL
    // ================================================

    if (document.querySelector(".service-list")) {

        gsap.from(".service-item", {
            opacity: 0,
            x: 65,
            stagger: 0.16,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".service-list",
                start: "top 80%"
            }
        });

    }

    // ================================================
    // APPROACH — HEADING ANIMATION
    // ================================================

    if (document.querySelector(".approach-top")) {

        gsap.from(".approach-top", {
            opacity: 0,
            y: 55,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".approach-top",
                start: "top 85%"
            }
        });

    }

    // ================================================
    // APPROACH — CINEMATIC IMAGE
    // ================================================

    if (document.querySelector(".approach-image")) {

        gsap.fromTo(".approach-image",
            {
                scale: 1.15
            },
            {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: ".approach-visual",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            }
        );

    }

    // ================================================
    // APPROACH — SURLA LOGO REVEAL
    // TOP TO BOTTOM, CONTROLLED BY SCROLL
    // ================================================

    const logoReveal = document.querySelector(
        ".approach-logo-reveal"
    );

    if (logoReveal) {

        gsap.to(logoReveal, {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
                trigger: ".approach-visual",
                start: "top 75%",
                end: "center 35%",
                scrub: 1
            }
        });

    }

    // ================================================
    // APPROACH — PILLARS
    // ================================================

    if (document.querySelector(".approach-pillars")) {

        gsap.from(".approach-pillar", {
            opacity: 0,
            y: 55,
            stagger: 0.2,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".approach-pillars",
                start: "top 85%"
            }
        });

    }

    // ================================================
    // CONTACT SECTION
    // ================================================

    if (document.querySelector(".contact h2")) {

        gsap.from(".contact h2", {
            opacity: 0,
            y: 70,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: ".contact",
                start: "top 75%"
            }
        });

        gsap.from(".contact-email, .contact-side", {
            opacity: 0,
            y: 35,
            stagger: 0.2,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".contact",
                start: "top 65%"
            }
        });

    }

    // ================================================
    // SCROLL PROGRESS BAR
    // ================================================

    const progressBar = document.createElement("div");

    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background: #ff5a1f;
        transform: scaleX(0);
        transform-origin: left;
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
            scrub: 0.2
        }
    });

    // ================================================
    // MOBILE NAVIGATION
    // ================================================

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", () => {

            const isOpen = mainNav.classList.toggle("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        mainNav.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });

        });

    }

    // ================================================
    // REFRESH SCROLL TRIGGERS
    // ================================================

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    console.log("SURLA — Cinematic animation engine loaded.");

});
