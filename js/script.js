
const menuToggle = document.getElementById("menuToggle");
const mobileNavbar = document.getElementById("mobileNavbar");

if (menuToggle && mobileNavbar) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mobileNavbar.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    mobileNavbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileNavbar.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}
