/* =================================================
   INTRO
================================================= */

const intro =
    document.getElementById("intro");

const body =
    document.body;


/*
    الموقع يبدأ مقفول
    عشان شاشة الاسم تظهر الأول
*/

body.classList.add("lock");


/*
    بعد 3.5 ثواني
    شاشة البداية تختفي
*/

window.addEventListener("load", () => {

    setTimeout(() => {

        intro.classList.add("hide");

        body.classList.remove("lock");

        startCounters();

    }, 3500);

});



/* =================================================
   COUNTERS
================================================= */

let countersStarted = false;


function startCounters() {

    if (countersStarted) {
        return;
    }

    countersStarted = true;


    const counters =
        document.querySelectorAll(
            "[data-target]"
        );


    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.target
            );

        const duration =
            1800;

        const start =
            performance.now();


        function update(currentTime) {

            const progress =
                Math.min(
                    (currentTime - start)
                    / duration,
                    1
                );


            const value =
                Math.floor(
                    target * progress
                );


            counter.textContent =
                value;


            if (progress < 1) {

                requestAnimationFrame(
                    update
                );

            } else {

                counter.textContent =
                    target;

            }

        }


        requestAnimationFrame(update);

    });

}



/* =================================================
   SERVICE IMAGE PREVIEW
================================================= */

const services =
    document.querySelectorAll(
        ".service"
    );


const preview =
    document.getElementById(
        "servicePreview"
    );


const previewImg =
    document.getElementById(
        "servicePreviewImg"
    );


services.forEach(service => {


    service.addEventListener(
        "mouseenter",
        () => {

            const image =
                service.dataset.image;


            if (image) {

                previewImg.src =
                    image;

            }


            preview.classList.add(
                "show"
            );

        }
    );


    service.addEventListener(
        "mouseleave",
        () => {

            preview.classList.remove(
                "show"
            );

        }
    );

});



/* =================================================
   SCROLL REVEAL
================================================= */

const revealElements =
    document.querySelectorAll(
        ".section-heading, " +
        ".service, " +
        ".about-photo, " +
        ".about-info, " +
        ".projects-heading, " +
        ".project, " +
        ".equipment-image, " +
        ".equipment-content, " +
        ".contact-content"
    );


revealElements.forEach(element => {

    element.classList.add(
        "reveal"
    );

});


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "active"
                    );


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

    revealObserver.observe(
        element
    );

});



/* =================================================
   HERO PARALLAX
================================================= */

const hero =
    document.querySelector(
        ".hero"
    );


const heroBg =
    document.querySelector(
        ".hero-bg"
    );


if (hero && heroBg) {

    hero.addEventListener(
        "mousemove",
        event => {

            const x =
                (event.clientX /
                window.innerWidth - .5);


            const y =
                (event.clientY /
                window.innerHeight - .5);


            heroBg.style.transform =
                `scale(1.04)
                 translate(
                    ${x * 12}px,
                    ${y * 12}px
                 )`;

        }
    );


    hero.addEventListener(
        "mouseleave",
        () => {

            heroBg.style.transform =
                "scale(1.04)";

        }
    );

}



/* =================================================
   MOBILE MENU
================================================= */

const menuBtn =
    document.getElementById(
        "menuBtn"
    );


const navbar =
    document.querySelector(
        ".navbar"
    );


if (menuBtn) {

    menuBtn.addEventListener(
        "click",
        () => {

            navbar.classList.toggle(
                "menu-open"
            );

        }
    );

}



/* =================================================
   CLOSE MOBILE MENU
================================================= */

document.querySelectorAll(
    ".navbar nav a"
).forEach(link => {

    link.addEventListener(
        "click",
        () => {

            navbar.classList.remove(
                "menu-open"
            );

        }
    );

});



/* =================================================
   SMOOTH SCROLL
================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(link => {

    link.addEventListener(
        "click",
        function(event) {

            const target =
                document.querySelector(
                    this.getAttribute("href")
                );


            if (!target) {
                return;
            }


            event.preventDefault();


            target.scrollIntoView({
                behavior:
                    "smooth",
                block:
                    "start"
            });

        }
    );

});



/* =================================================
   BIG IMAGE PARALLAX
================================================= */

const bigImage =
    document.querySelector(
        ".big-image"
    );


const bigImageBg =
    document.querySelector(
        ".big-image-bg"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            !bigImage ||
            !bigImageBg
        ) {
            return;
        }


        const rect =
            bigImage.getBoundingClientRect();


        if (
            rect.top <
            window.innerHeight &&
            rect.bottom > 0
        ) {

            const movement =
                (window.innerHeight -
                rect.top) * 0.025;


            bigImageBg.style.transform =
                `translateY(
                    ${movement}px
                )
                scale(1.05)`;

        }

    }
);



/* =================================================
   ACTIVE NAVIGATION
================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        ".navbar nav a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;


            if (
                window.scrollY >=
                sectionTop
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute(
                    "href"
                ) ===
                "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);



/* =================================================
   PHONE / WHATSAPP
================================================= */

const phoneNumber =
    "01208268897";

const whatsappNumber =
    "01141831686";


/*
    أرقام التواصل موجودة بالفعل
    في روابط HTML.

    الهاتف:
    tel:01208268897

    واتساب:
    https://wa.me/201141831686
*/


console.log(
    "شركة المقاول طه الناحل جاهزة."
);