/* ==========================================================
   MOBILE MENU
========================================================== */

const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle) {

    navToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        navToggle.classList.toggle("active");

    });

}

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        navToggle.classList.remove("active");

    });

});

/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   FADE IN ANIMATION
========================================================== */

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {

        threshold: .15

    }

);

document.querySelectorAll(".scene").forEach(scene => {

    scene.classList.add("hidden");

    observer.observe(scene);

});

/* ==========================================================
   GALLERY LIGHTBOX
========================================================== */

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.querySelector(".lightbox-close");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImage.src = image.src;

    });

});

lightboxClose.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click", e => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

    }

});

/* ==========================================================
   CHECKLIST
========================================================== */

const checklist = document.querySelectorAll(".check-item input");

const success = document.querySelector(".checklist-success");

function checkChecklist() {

    let complete = true;

    checklist.forEach(item => {

        if (!item.checked) {

            complete = false;

        }

    });

    if (complete) {

        success.style.display = "block";

    }

    else {

        success.style.display = "none";

    }

}

checklist.forEach(item => {

    item.addEventListener("change", checkChecklist);

});
/* ==========================================================
   EASTER EGG
========================================================== */

const campfire = document.getElementById("campfire");
const secretCard = document.getElementById("secretCard");
const canvas = document.getElementById("confettiCanvas");

let fireClicks = 0;

campfire.addEventListener("click", () => {

    fireClicks++;

    campfire.animate(
        [
            { transform: "scale(1)" },
            { transform: "scale(1.2)" },
            { transform: "scale(1)" }
        ],
        {
            duration: 250
        }
    );

    if (fireClicks >= 5) {

        fireClicks = 0;

        secretCard.classList.add("show");

        launchConfetti();

        setTimeout(() => {

            secretCard.classList.remove("show");

        }, 4500);

    }

});

/* ==========================================================
   CONFETTI
========================================================== */

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function launchConfetti() {

    particles = [];

    for (let i = 0; i < 180; i++) {

        particles.push({

            x: Math.random() * canvas.width,

            y: -20,

            size: Math.random() * 8 + 4,

            speed: Math.random() * 4 + 2,

            angle: Math.random() * Math.PI * 2,

            rotation: Math.random() * 360,

            color: [

                "#7C9A75",
                "#EFB79B",
                "#F4E7D3",
                "#FFD166",
                "#FFFFFF"

            ][Math.floor(Math.random() * 5)]

        });

    }

    animateConfetti();

}

function animateConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.y += particle.speed;

        particle.x += Math.sin(particle.angle);

        particle.rotation += 3;

        ctx.save();

        ctx.translate(particle.x, particle.y);

        ctx.rotate(particle.rotation * Math.PI / 180);

        ctx.fillStyle = particle.color;

        ctx.fillRect(

            -particle.size / 2,
            -particle.size / 2,
            particle.size,
            particle.size

        );

        ctx.restore();

        if (particle.y > canvas.height + 30) {

            particles.splice(index, 1);

        }

    });

    if (particles.length > 0) {

        requestAnimationFrame(animateConfetti);

    } else {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

    }

}

/* ==========================================================
   HERO PARALLAX
========================================================== */

const heroImage = document.querySelector(".hero-image");

window.addEventListener("scroll", () => {

    const offset = window.scrollY;

    if (heroImage) {

        heroImage.style.transform =
            `translateY(${offset * 0.25}px) scale(1.08)`;

    }

});

/* ==========================================================
   SMOOTH HOVER FOR BUTTONS
========================================================== */

const buttons = document.querySelectorAll(
    ".wishlist-button, .map-button"
);

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.animate(
            [
                { transform: "translateY(0px)" },
                { transform: "translateY(-3px)" }
            ],
            {
                duration: 180,
                fill: "forwards"
            }
        );

    });

    button.addEventListener("mouseleave", () => {

        button.animate(
            [
                { transform: "translateY(-3px)" },
                { transform: "translateY(0px)" }
            ],
            {
                duration: 180,
                fill: "forwards"
            }
        );

    });

});

/* ==========================================================
   SCROLL INDICATOR
========================================================== */

const scrollIndicator = document.querySelector(".scroll-indicator");

window.addEventListener("scroll", () => {

    if (!scrollIndicator) return;

    if (window.scrollY > 120) {

        scrollIndicator.style.opacity = "0";
        scrollIndicator.style.pointerEvents = "none";

    } else {

        scrollIndicator.style.opacity = "1";
        scrollIndicator.style.pointerEvents = "auto";

    }

});

/* ==========================================================
   PRELOADER FOR IMAGES
========================================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

/* ==========================================================
   END
========================================================== */

console.log(
    "🌿 Маленькое приключение успешно загружено ❤️"
);