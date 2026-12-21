
/* =====================================================
   SURLA SPORTS MANAGEMENT
   CONTACT PAGE — CINEMATIC ANIMATION ENGINE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // FOOTER YEAR
    // ================================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // ================================================
    // MOBILE NAVIGATION
    // ================================================

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }

    // ================================================
    // FORM SUBMISSION
    // ================================================

    const contactForm = document.getElementById("contactForm");
    const submitButton = document.querySelector(".submit-button");

    if (contactForm && submitButton) {

        contactForm.addEventListener("submit", () => {
            submitButton.innerHTML = "SENDING...";
            submitButton.disabled = true;
        });

    }

    // ================================================
    // CHECK ANIMATION LIBRARIES
    // ================================================

    if (
        typeof gsap === "undefined" ||
        typeof ScrollTrigger === "undefined"
    ) {
        console.warn("GSAP unavailable. Contact page animations skipped.");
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
    // LENIS — SMOOTH SCROLL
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
    // INTRO ANIMATION
    // ================================================

    const introTimeline = gsap.timeline({
        defaults: {
            ease: "power4.out"
        }
    });

    introTimeline
        .from(".contact-intro .eyebrow", {
            opacity: 0,
            y: 25,
            duration: 0.8
        })
        .from(".contact-intro h1", {
            opacity: 0,
            y: 90,
            clipPath: "inset(0 0 100% 0)",
            duration: 1.2
        }, "-=0.4")
        .from(".intro-text", {
            opacity: 0,
            y: 30,
            duration: 0.9
        }, "-=0.65")
        .from(".category", {
            opacity: 0,
            x: -45,
            stagger: 0.16,
            duration: 0.8
        }, "-=0.4")
        .from(".direct-email", {
            opacity: 0,
            y: 25,
            duration: 0.8
        }, "-=0.3");

    // ================================================
    // FORM PANEL INTRO
    // ================================================

    const formTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    formTimeline
        .from(".form-panel", {
            opacity: 0,
            x: 70,
            scale: 0.97,
            duration: 1.2
        }, 0.35)
        .from(".form-heading", {
            opacity: 0,
            y: 25,
            duration: 0.8
        }, 0.65)
        .from(".form-group", {
            opacity: 0,
            y: 22,
            stagger: 0.1,
            duration: 0.65
        }, 0.8)
        .from(".form-footer", {
            opacity: 0,
            y: 20,
            duration: 0.7
        }, 1.25);

    // ================================================
    // BACKGROUND MOVEMENT
    // ================================================

    gsap.to(".ambient-light", {
        scale: 1.15,
        x: 35,
        y: -20,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".light-beam", {
        xPercent: 12,
        opacity: 0.8,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to(".floor-glow", {
        x: 60,
        opacity: 0.75,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ================================================
    // BACKGROUND PARALLAX
    // ================================================

    gsap.to(".ambient-light", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: ".contact-page",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });

    // ================================================
    // CONTACT CATEGORIES
    // ================================================

    gsap.from(".category", {
        opacity: 0,
        x: -35,
        stagger: 0.18,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".contact-categories",
            start: "top 85%"
        }
    });

    // ================================================
    // FORM PANEL SCROLL REVEAL
    // ================================================

    gsap.from(".form-panel", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".form-panel",
            start: "top 90%"
        }
    });

    // ================================================
    // FOOTER REVEAL
    // ================================================

    gsap.from(".page-bottom", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".page-bottom",
            start: "top 95%"
        }
    });

    // ================================================
    // BUTTON INTERACTION
    // ================================================

    if (submitButton) {

        submitButton.addEventListener("mouseenter", () => {
            gsap.to(submitButton, {
                y: -4,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        submitButton.addEventListener("mouseleave", () => {
            gsap.to(submitButton, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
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
    // REFRESH SCROLL TRIGGERS
    // ================================================

    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

    console.log("SURLA — Contact animation engine loaded.");

});
