/* =========================================
   AL MUKHTHAR - MOBILE NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mobileNavbar = document.getElementById("mobileNavbar");

    if (!menuToggle || !mobileNavbar) return;

    const closeMenu = () => {
        mobileNavbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = mobileNavbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mobileNavbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close the menu when the Escape key is pressed.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });
});


/* =========================================
   WHOLESALE FABRIC IMAGE SLIDESHOW
   Changes image every 3 seconds (maximum 5).
========================================= */
document.addEventListener("DOMContentLoaded", async () => {
    const slideA = document.getElementById("wholesaleSlideA");
    const slideB = document.getElementById("wholesaleSlideB");

    if (!slideA || !slideB) return;

    // Add up to five images to the images folder using these exact filenames.
    const imageFiles = [
        "images/fabric.png",
        "images/fabric-2.png",
        "images/fabric-3.png",
        "images/fabric-4.png",
        "images/fabric-5.png"
    ];

    // Preload images and skip optional files that have not been added.
    const availableImages = (await Promise.all(imageFiles.map(src => new Promise(resolve => {
        const image = new Image();
        image.onload = () => resolve(src);
        image.onerror = () => resolve(null);
        image.src = src;
    })))).filter(Boolean);

    if (availableImages.length < 2) return;

    let currentIndex = 0;
    let showingA = true;

    window.setInterval(() => {
        currentIndex = (currentIndex + 1) % availableImages.length;
        const incoming = showingA ? slideB : slideA;
        const outgoing = showingA ? slideA : slideB;

        incoming.src = availableImages[currentIndex];
        incoming.alt = `Wholesale fabric selection ${currentIndex + 1}`;
        incoming.classList.add("is-active");
        outgoing.classList.remove("is-active");
        showingA = !showingA;
    }, 3000);
});

// WHOLESALE FABRIC IMAGE SLIDESHOW
document.addEventListener("DOMContentLoaded", () => {
    const slideA = document.getElementById("wholesaleSlideA");
    const slideB = document.getElementById("wholesaleSlideB");

    if (!slideA || !slideB) return;

    // Maximum 6 fabric images
// Wholesale fabric slideshow images
const imageVersion = "2";

const images = [
    "images/fabric1.png?v=" + imageVersion,
    "images/fabric2.png?v=" + imageVersion,
    "images/fabric3.png?v=" + imageVersion,
    "images/fabric4.png?v=" + imageVersion,
    "images/fabric5.png?v=" + imageVersion,
    "images/fabric6.png?v=" + imageVersion
];

    // Preload images
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    let currentIndex = 0;
    let activeSlide = slideA;
    let inactiveSlide = slideB;

    // Change image every 4 seconds
    setInterval(() => {
        const nextIndex = (currentIndex + 1) % images.length;
        const nextImage = images[nextIndex];

        const preload = new Image();

        preload.onload = () => {
            inactiveSlide.src = nextImage;
            inactiveSlide.alt = "Premium fabric selection for wholesale supply";

            requestAnimationFrame(() => {
                inactiveSlide.classList.add("is-active");
                activeSlide.classList.remove("is-active");

                // Switch active and inactive images
                const previousSlide = activeSlide;
                activeSlide = inactiveSlide;
                inactiveSlide = previousSlide;

                currentIndex = nextIndex;
            });
        };

        preload.onerror = () => {
            console.warn("Could not load slideshow image:", nextImage);
            currentIndex = nextIndex;
        };

        preload.src = nextImage;

    }, 3000);
});

