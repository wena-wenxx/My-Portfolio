/* ==========================================
   MOBILE MENU
========================================== */

const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");

if (mobileMenu && navLinks) {

    mobileMenu.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = mobileMenu.querySelector("i");

        if (navLinks.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");

        } else {

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

}


/* ==========================================
   CLOSE MOBILE MENU WHEN LINK IS CLICKED
========================================== */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (mobileMenu) {

            const icon = mobileMenu.querySelector("i");

            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");

        }

    });

});


/* ==========================================
   THEME TOGGLE
========================================== */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const icon = themeToggle.querySelector("i");

        if (document.body.classList.contains("light-theme")) {

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

            localStorage.setItem("theme", "light");

        } else {

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

            localStorage.setItem("theme", "dark");

        }

    });

}


/* ==========================================
   LOAD SAVED THEME
========================================== */

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    if (themeToggle) {

        const icon = themeToggle.querySelector("i");

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

}


/* ==========================================
   CONTACT FORM
========================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            alert("Please complete all fields.");

            return;

        }


        const subject =
            encodeURIComponent(
                "Portfolio Inquiry from " + name
            );


        const body =
            encodeURIComponent(
                "Name: " +
                name +
                "\n\nEmail: " +
                email +
                "\n\nMessage:\n" +
                message
            );


        window.location.href =
            "mailto:wenanacontiga@gmail.com" +
            "?subject=" +
            subject +
            "&body=" +
            body;

    });

}


/* ==========================================
   ACTIVE NAVIGATION ON SCROLL
========================================== */

const sections =
    document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});
