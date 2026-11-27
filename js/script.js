/* =========================================
   VINTRI WEBSITE
   Main JavaScript
========================================= */


document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("open");
            document.body.classList.toggle("menu-open");

        });


        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                menuToggle.classList.remove("active");
                navMenu.classList.remove("open");
                document.body.classList.remove("menu-open");

            });

        });

    }


    /* =========================================
       NAVBAR SCROLL EFFECT
    ========================================= */

    const navbar = document.querySelector(".site-header");

    function handleNavbar() {

        if (!navbar) return;

        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleNavbar);

    handleNavbar();


    /* =========================================
       SCROLL REVEAL ANIMATION
    ========================================= */

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =========================================
       ACTIVE PAGE
    ========================================= */

    const currentPage = window.location.pathname.split("/").pop();

    const pageLinks = document.querySelectorAll(".nav-menu a");

    pageLinks.forEach(link => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

        if (
            currentPage === "" &&
            linkPage === "index.html"
        ) {
            link.classList.add("active");
        }

    });



    /* =========================================
       OPEN PROJECT / EXTERNAL LINKS IN NEW TAB
    ========================================= */

    document.querySelectorAll(".project-link, a[href^='http']").forEach(link => {

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");

    });

    /* =========================================
       FOOTER YEAR
    ========================================= */

    const yearElements = document.querySelectorAll("#year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    /* =========================================
       CONTACT FORM -> WHATSAPP
    ========================================= */

    const WHATSAPP_NUMBER = "918679597369"; // country code 91 + number

    const contactForm = document.querySelector("#contactForm");
    const formMessage = document.querySelector("#formMessage");

    function showFormMessage(text, color) {
        if (!formMessage) return;
        formMessage.style.display = "block";
        formMessage.style.color = color;
        formMessage.textContent = text;
    }

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const name = document.querySelector("#name")?.value.trim();
            const email = document.querySelector("#email")?.value.trim();
            const subjectEl = document.querySelector("#subject");
            const message = document.querySelector("#message")?.value.trim();

            const projectType =
                subjectEl && subjectEl.value
                    ? subjectEl.options[subjectEl.selectedIndex].text
                    : "Not selected";

            if (!name || !email || !message) {
                showFormMessage("Please fill in all required fields.", "#dc2626");
                return;
            }

            const text =
                "*New enquiry from Vintri website*\n\n" +
                "*Name:* " + name + "\n" +
                "*Email:* " + email + "\n" +
                "*Project Type:* " + projectType + "\n\n" +
                "*Message:*\n" + message;

            const url =
                "https://wa.me/" + WHATSAPP_NUMBER +
                "?text=" + encodeURIComponent(text);

            const opened = window.open(url, "_blank", "noopener");

            if (!opened) {
                window.location.href = url;
            }

            showFormMessage("Opening WhatsApp... just press Send to deliver your message.", "#14e8b4");

            contactForm.reset();

        });

    }


    /* =========================================
       BUTTON RIPPLE EFFECT
    ========================================= */

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("click", function(event) {

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = `${size}px`;
            ripple.style.height = `${size}px`;

            ripple.style.position = "absolute";
            ripple.style.borderRadius = "50%";
            ripple.style.background = "rgba(255,255,255,0.25)";
            ripple.style.pointerEvents = "none";

            ripple.style.left =
                `${event.clientX - rect.left - size / 2}px`;

            ripple.style.top =
                `${event.clientY - rect.top - size / 2}px`;

            ripple.style.transform = "scale(0)";
            ripple.style.animation = "buttonRipple 0.6s ease-out";

            this.style.position = "relative";
            this.style.overflow = "hidden";

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);

        });

    });


    /* =========================================
       CARD MOUSE MOVEMENT
    ========================================= */

    const cards = document.querySelectorAll(
        ".service-card, .skill-item, .hire-card"
    );

    cards.forEach(card => {

        card.addEventListener("mousemove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -1.5;

            const rotateY =
                ((x - centerX) / centerX) * 1.5;

            card.style.transform =
                `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

});


/* =========================================
   RIPPLE ANIMATION
========================================= */

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `
    @keyframes buttonRipple {
        to {
            transform: scale(2.5);
            opacity: 0;
        }
    }
`;

document.head.appendChild(rippleStyle);
