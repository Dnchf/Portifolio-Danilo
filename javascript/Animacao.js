/* ================= DIGITAÇÃO (bilíngue PT/EN) ================= */
const L = window.SiteI18n || { t: (k) => k };
const TYPING_KEYS = ["hero.t1", "hero.t2", "hero.t3"];

function getTypingTexts() { return TYPING_KEYS.map((k) => L.t(k)); }

const typingElement = document.getElementById("typing-name");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeTimer = null;
let typingActive = false;
let awaitingLoad = false;

function typeEffect() {
    const texts = getTypingTexts();
    const current = texts[textIndex] || "";

    charIndex += isDeleting ? -1 : 1;
    typingElement.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 40 : 90;

    if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1500;               // pausa com o texto completo
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        delay = 400;                // pausa antes da próxima frase
    }

    typeTimer = setTimeout(typeEffect, delay);
}

function bootTyping() {
    if (typingActive || awaitingLoad) return;
    typingActive = true;
    typeEffect();
}

function prepareStart() {
    if (reduceMotion) {
        typingElement.textContent = getTypingTexts()[0];   // sem animação
        return;
    }
    if (typingActive || awaitingLoad) return;
    if (document.documentElement.classList.contains("loading")) {
        awaitingLoad = true;
        document.addEventListener("loader:done", () => {
            awaitingLoad = false;
            bootTyping();
        }, { once: true });
    } else {
        bootTyping();
    }
}

if (typingElement) {
    prepareStart();

    /* Trocou o idioma? Reinicia a digitação com as frases novas */
    document.addEventListener("site:langchange", () => {
        clearTimeout(typeTimer);
        textIndex = 0;
        charIndex = 0;
        isDeleting = false;
        typingElement.textContent = "";
        typingActive = false;
        awaitingLoad = false;
        prepareStart();
    });
}

/* ================= PARTICLES ================= */
const isMobile = window.innerWidth < 768;

if (typeof particlesJS === "function" && document.getElementById("particles-js")) {
particlesJS("particles-js", {
    particles: {
        number: {
            value: isMobile ? 35 : 80,
            density: { enable: true, value_area: 800 }
        },
        color: { value: "#ffbb00" },
        shape: { type: "circle" },
        opacity: { value: 0.4 },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.3,
            width: 1
        },
        move: { enable: true, speed: reduceMotion ? 0.3 : 2 }
    },
    interactivity: {
        detect_on: "window",    // o canvas fica atrás do conteúdo, então escuta a janela
        events: {
            onhover: { enable: !isMobile, mode: "repulse" },
            resize: true
        },
        modes: {
            repulse: { distance: 100, duration: 0.4 }
        }
    },
    retina_detect: true
});
}
