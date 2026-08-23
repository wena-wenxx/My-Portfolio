/* =========================================================
   PAGE LOADER
========================================================= */

window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 700);

});


/* =========================================================
   MOBILE MENU
========================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    const icon =
        menuToggle.querySelector("i");

    if (navLinks.classList.contains("open")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});


/* CLOSE MOBILE MENU */

document.querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            const icon =
                menuToggle.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });


/* =========================================================
   HEADER SCROLL
========================================================= */

const header =
    document.querySelector(".header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(
                        entry.target
                    );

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


/* =========================================================
   PORTFOLIO CAROUSEL
========================================================= */

const carousel =
    document.getElementById(
        "portfolioCarousel"
    );

const prevBtn =
    document.getElementById(
        "prevBtn"
    );

const nextBtn =
    document.getElementById(
        "nextBtn"
    );

const indicators =
    document.getElementById(
        "carouselIndicators"
    );


const cards =
    document.querySelectorAll(
        ".portfolio-card"
    );


/* CREATE INDICATORS */

cards.forEach((card, index) => {

    const indicator =
        document.createElement("span");

    if (index === 0) {

        indicator.classList.add("active");

    }

    indicators.appendChild(indicator);

});


const indicatorItems =
    indicators.querySelectorAll("span");


function getScrollAmount() {

    const card =
        cards[0];

    if (!card) return 300;

    const gap = 20;

    return card.offsetWidth + gap;

}


nextBtn.addEventListener("click", () => {

    carousel.scrollBy({

        left: getScrollAmount(),

        behavior: "smooth"

    });

});


prevBtn.addEventListener("click", () => {

    carousel.scrollBy({

        left: -getScrollAmount(),

        behavior: "smooth"

    });

});


/* UPDATE INDICATORS */

carousel.addEventListener(
    "scroll",
    () => {

        const position =
            carousel.scrollLeft;

        const amount =
            getScrollAmount();

        const index =
            Math.round(
                position / amount
            );

        indicatorItems.forEach(
            (indicator, i) => {

                indicator.classList.toggle(
                    "active",
                    i === index
                );

            }
        );

    }
);


/* =========================================================
   PORTFOLIO FILTER
========================================================= */

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn => {

                btn.classList.remove(
                    "active"
                );

            });


            button.classList.add(
                "active"
            );


            const filter =
                button.dataset.filter;


            cards.forEach(card => {

                const category =
                    card.dataset.category;


                if (
                    filter === "all" ||
                    category === filter
                ) {

                    card.style.display =
                        "block";

                } else {

                    card.style.display =
                        "none";

                }

            });


            carousel.scrollTo({

                left: 0,

                behavior: "smooth"

            });

        }
    );

});


/* =========================================================
   IMAGE MODAL
========================================================= */

const imageModal =
    document.getElementById(
        "imageModal"
    );

const modalImage =
    document.getElementById(
        "modalImage"
    );

const modalTitle =
    document.getElementById(
        "modalTitle"
    );

const modalClose =
    document.getElementById(
        "modalClose"
    );


const imageButtons =
    document.querySelectorAll(
        ".view-image"
    );


imageButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const image =
                button.dataset.image;

            const title =
                button.dataset.title;


            modalImage.src =
                image;

            modalImage.alt =
                title;

            modalTitle.textContent =
                title;


            imageModal.classList.add(
                "active"
            );


            document.body.classList.add(
                "modal-open"
            );

        }
    );

});


function closeModal() {

    imageModal.classList.remove(
        "active"
    );

    document.body.classList.remove(
        "modal-open"
    );

}


modalClose.addEventListener(
    "click",
    closeModal
);


imageModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            imageModal
        ) {

            closeModal();

        }

    }
);


document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeModal();

        }

    }
);


/* =========================================================
   BACK TO TOP
========================================================= */

const backToTop =
    document.getElementById(
        "backToTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 500) {

            backToTop.classList.add(
                "show"
            );

        } else {

            backToTop.classList.remove(
                "show"
            );

        }

    }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================================
   PREVENT BROKEN EMAIL PLACEHOLDER
=========================================================

   Replace your.email@gmail.com in HTML with your
   actual professional email.
========================================================= */


/* =========================================================
   IMAGE CAROUSEL AUTO SCROLL
========================================================= */

let autoScroll =
    setInterval(() => {

        if (
            carousel.scrollLeft +
            carousel.clientWidth >=
            carousel.scrollWidth - 10
        ) {

            carousel.scrollTo({

                left: 0,

                behavior: "smooth"

            });

        } else {

            carousel.scrollBy({

                left: getScrollAmount(),

                behavior: "smooth"

            });

        }

    }, 5000);


/* STOP AUTO SCROLL WHEN HOVERED */

carousel.addEventListener(
    "mouseenter",
    () => {

        clearInterval(autoScroll);

    }
);


/* RESUME AUTO SCROLL */

carousel.addEventListener(
    "mouseleave",
    () => {

        autoScroll =
            setInterval(() => {

                if (
                    carousel.scrollLeft +
                    carousel.clientWidth >=
                    carousel.scrollWidth - 10
                ) {

                    carousel.scrollTo({

                        left: 0,

                        behavior: "smooth"

                    });

                } else {

                    carousel.scrollBy({

                        left:
                            getScrollAmount(),

                        behavior: "smooth"

                    });

                }

            }, 5000);

    }
);
