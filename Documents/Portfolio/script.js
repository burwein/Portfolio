// script.js

// ------------------------------
// Smooth scroll for internal links
// ------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ------------------------------
// Highlight active nav link based on scroll position
// ------------------------------
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll("section");
    let scrollPos = window.scrollY + 100;
    sections.forEach(section => {
        if (scrollPos > section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
            document.querySelector(`nav a[href="#${section.id}"]`)?.classList.add("active");
        }
    });
});

// ------------------------------
// Contact Form Validation with Modal
// ------------------------------
const contactForm = document.querySelector("form");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            showModal("⚠️ Please fill in all fields.");
            return;
        }

        if (!validateEmail(email)) {
            showModal("❌ Please enter a valid email address.");
            return;
        }

        showModal("✅ Thank you, " + name + "! Your message has been sent successfully.");
        contactForm.reset();
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showModal(message) {
    const modal = document.getElementById("modal");
    const modalMessage = document.getElementById("modal-message");
    modalMessage.textContent = message;
    modal.style.display = "flex";
    setTimeout(() => {
        modal.style.display = "none";
    }, 3000);
}

document.getElementById("modal-close").addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});

// ------------------------------
// Greeting Message (Dynamic)
// ------------------------------
function greetingMessage() {
    const hours = new Date().getHours();
    let greeting;
    if (hours < 12) {
        greeting = "Good Morning 🌞";
    } else if (hours < 18) {
        greeting = "Good Afternoon 🌤️";
    } else {
        greeting = "Good Evening 🌙";
    }

    const greetElement = document.getElementById("greeting");
    if (greetElement) {
        greetElement.textContent = greeting;
    }
}
greetingMessage();

// ------------------------------
// Fade-in Animation on Scroll
// ------------------------------
const fadeElements = document.querySelectorAll(".fade-in");

const appearOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("appear");
        observer.unobserve(entry.target);
    });
}, appearOptions);

fadeElements.forEach(el => {
    appearOnScroll.observe(el);
});

// ------------------------------
// Typing Effect with Blinking Cursor
// ------------------------------
function typeWriter(elementId, text, speed = 80) {
    let i = 0;
    const element = document.getElementById(elementId);

    function typing() {
        if (i < text.length) {
            element.innerHTML = text.substring(0, i + 1) + '<span class="cursor"></span>';
            i++;
            setTimeout(typing, speed);
        } else {
            element.innerHTML = text + '<span class="cursor"></span>'; // keep cursor after done
        }
    }
    typing();
}

// Run typing effect on page load
window.addEventListener("DOMContentLoaded", () => {
    const heroTitle = document.getElementById("hero-title");
    if (heroTitle) {
        const text = "Transforming Lives Through Education & Mentorship";
        heroTitle.innerHTML = ""; // clear default text
        typeWriter("hero-title", text, 70);
    }
});
