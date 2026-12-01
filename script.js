// ======================================
// PORTFOLIO JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // TYPING EFFECT
    // ======================================

    const words = [
        "Software Developer",
        "IT Student",
        "FastAPI Developer",
        "AI Enthusiast",
        "Problem Solver"
    ];

    const typing = document.getElementById("typing");

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        if (!typing) return;

        const currentWord = words[wordIndex];

        if (!deleting) {

            typing.textContent = currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typing.textContent = currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(typeEffect, deleting ? 60 : 120);

    }

    typeEffect();

    // ======================================
    // NAVBAR EFFECT
    // ======================================

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (!header) return;

        if (window.scrollY > 60) {

            header.style.padding = "15px 8%";
            header.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";
            header.style.background = "rgba(255,255,255,.95)";

        } else {

            header.style.padding = "20px 8%";
            header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
            header.style.background = "rgba(255,255,255,.85)";

        }

    });

    // ======================================
    // ACTIVE NAVIGATION
    // ======================================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    function activateNav() {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", activateNav);

    // ======================================
    // SCROLL REVEAL
    // ======================================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.2

    });

    document.querySelectorAll("section").forEach(section => {

        section.classList.add("hidden");

        observer.observe(section);

    });

    // ======================================
    // SMOOTH SCROLL
    // ======================================

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            if (!href.startsWith("#")) return;

            e.preventDefault();

            const target = document.querySelector(href);

            if (!target) return;

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

    // ======================================
    // CONTACT FORM
    // ======================================

   const form = document.getElementById("contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

emailjs.sendForm(

"service_qs44x9s",
"template_qbsceij",
this

)

.then(()=>{

alert("Message sent successfully!");

form.reset();

})

.catch((error)=>{

alert("Failed to send message.");

console.log(error);

});

});
};
})