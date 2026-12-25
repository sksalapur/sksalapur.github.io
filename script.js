// Custom Cursor Logic
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Slight delay for the outline for a smooth effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 50, fill: "forwards" });
});

// Hover effect for links
const interactiveElements = document.querySelectorAll('a, button, .tag, .social-btn');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '45px';
        cursorOutline.style.height = '45px';
        cursorOutline.style.backgroundColor = 'rgba(127, 82, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '30px';
        cursorOutline.style.height = '30px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Typewriter Effect
const textElement = document.querySelector('.typewriter-text');
const phrases = [
    "Building Things That Actually Ship",
    "Android | Kotlin | Jetpack Compose | FFmpeg",
    "AOSP 17 ROMs | Linux 6.6 Kernel | ADPF",
    "Python | FastAPI | Next.js & RAG",
    "Audio HAL | Native C++ | HIDL | SELinux"
];
let phraseIndex = 0;
let letterIndex = 0;
let currentPhrase = "";
let isDeleting = false;
let typingSpeed = 100;

function type() {
    currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, letterIndex - 1);
        letterIndex--;
        typingSpeed = 50; // Faster deleting
    } else {
        textElement.textContent = currentPhrase.substring(0, letterIndex + 1);
        letterIndex++;
        typingSpeed = 100; // Normal typing
    }

    // If word is completely typed out
    if (!isDeleting && letterIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end of phrase
    } 
    // If word is completely deleted
    else if (isDeleting && letterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Pause before new phrase
    }

    setTimeout(type, typingSpeed);
}

// Start typing effect on load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 1000);
});

// Scroll Reveal Animation using IntersectionObserver
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.05 // Trigger reliably even on tall sections across smaller viewports
    });

    reveals.forEach((element) => {
        observer.observe(element);
    });
}
reveal();

// Navbar Background on Scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(6, 9, 19, 0.95)';
        nav.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        nav.style.background = 'rgba(6, 9, 19, 0.7)';
        nav.style.boxShadow = 'none';
    }
});

// Vanilla 3D Tilt Effect Injection
// Subtle, restrained perspective tilt for spotlight and project cards
const script = document.createElement('script');
script.src = "https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.8.0/vanilla-tilt.min.js";
script.onload = () => {
    VanillaTilt.init(document.querySelectorAll(".spotlight-card.tilt"), {
        max: 1.5,
        speed: 700,
        glare: true,
        "max-glare": 0.06,
        scale: 1.004
    });
    VanillaTilt.init(document.querySelectorAll(".project-card.tilt"), {
        max: 3,
        speed: 700,
        glare: true,
        "max-glare": 0.08,
        scale: 1.008
    });
};
document.body.appendChild(script);
