/* =========================================================
   LUXE CUTS
   JavaScript
   ========================================================= */


/* =========================================================
   MOBILE NAVIGATION
   Opens and closes the hamburger menu
   ========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


/*
    Close the mobile menu after clicking
    a navigation link.
*/

const navigationLinks = document.querySelectorAll(".nav-links a");


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});



/* =========================================================
   HEADER SCROLL EFFECT
   Adds a small shadow when the user scrolls
   ========================================================= */

const header = document.getElementById("header");


window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 10px 40px rgba(0, 0, 0, 0.25)";

    } else {

        header.style.boxShadow = "none";

    }

});



/* =========================================================
   APPOINTMENT FORM
   Demo only — doesn't send data to a server.
   ========================================================= */

const appointmentForm =
    document.getElementById("appointmentForm");

const formMessage =
    document.getElementById("formMessage");


appointmentForm.addEventListener("submit", function (event) {

    /*
        Prevent the browser from refreshing
        the page when the form is submitted.
    */

    event.preventDefault();


    /*
        Show success message.
    */

    formMessage.textContent =
        "✓ Appointment request received! We'll contact you shortly.";


    /*
        Clear the form after submission.
    */

    appointmentForm.reset();


    /*
        Remove the success message after 6 seconds.
    */

    setTimeout(function () {

        formMessage.textContent = "";

    }, 6000);

});



/* =========================================================
   AUTOMATIC COPYRIGHT YEAR
   ========================================================= */

const currentYear =
    document.getElementById("currentYear");


currentYear.textContent =
    new Date().getFullYear();



/* =========================================================
   SIMPLE SCROLL REVEAL ANIMATION
   Elements appear when entering the screen.
   ========================================================= */

const animatedElements =
    document.querySelectorAll(
        ".service-card, .barber-card, .review-card, .gallery-item"
    );


const observer =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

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


animatedElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});