document.addEventListener("DOMContentLoaded", () => {

    /* ================= LOADING ================= */
    const root = document.documentElement;
    const loader = document.getElementById("loader");
    const I18N = window.SiteI18n || { t: (k) => k }; // textos dinâmicos bilíngues

    function initLoader() {
        if (!loader) return;
        if (!root.classList.contains("loading")) { loader.remove(); return; }

        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        scrollTo(0, 0);

        const mark = loader.querySelector(".loader-mark");
        const num = document.getElementById("loader-num");
        const fill = document.getElementById("loader-fill");
        const heroMark = document.querySelector(".hero-mark") || document.querySelector(".hero");

        const MIN_TIME = 1200;          // tempo mínimo na tela (ms)
        const start = performance.now();
        let ready = false;
        let shown = 0;
        let finished = false;

        Promise.all([
            new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r, { once: true })),
            document.fonts.ready
        ]).then(() => { ready = true; });
        setTimeout(() => { ready = true; }, 5000);   // plano B

        // só mostra o DN quando a fonte Nordic estiver pronta
        document.fonts.load("100px Nordic").then(() => loader.classList.add("show")).catch(() => {});
        setTimeout(() => loader.classList.add("show"), 800);

        function tick(now) {
            const cap = (ready && now - start >= MIN_TIME) ? 100 : 90;
            shown += (cap - shown) * 0.07;
            if (cap === 100 && shown > 99.4) shown = 100;

            const v = Math.round(shown);
            num.textContent = v;
            fill.style.width = v + "%";
            mark.style.setProperty("--p", v + "%");

            if (shown >= 100) return finish();
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);

        function finish() {
            if (finished) return;
            finished = true;
            try { sessionStorage.setItem("visited", "1"); } catch (e) {}

            loader.classList.add("hide-info");                  // some contador e barra

            setTimeout(() => {
                const a = mark.getBoundingClientRect();
                const b = heroMark.getBoundingClientRect();
                mark.style.setProperty("--tx", `${(b.left + b.width / 2) - (a.left + a.width / 2)}px`);
                mark.style.setProperty("--ty", `${(b.top + b.height / 2) - (a.top + a.height / 2)}px`);
                loader.classList.add("fly");                    // DN voa para o centro

                let done = false;
                const end = () => {
                    if (done) return;
                    done = true;
                    root.classList.remove("loading");           // as informações entram
                    loader.remove();
                    document.dispatchEvent(new Event("loader:done"));
                };
                mark.addEventListener("transitionend", e => {
                    if (e.target === mark && e.propertyName === "transform") end();
                });
                setTimeout(end, 1300);                          // plano B
            }, 350);
        }
    }

    initLoader();

    /* ================= REVEAL AO ROLAR ================= */
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.05 });

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    /* ================= SPOTLIGHT NOS CARDS ================= */
    document.querySelectorAll(".proj-card").forEach(card => {
        card.addEventListener("pointermove", e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty("--x", `${e.clientX - r.left}px`);
            card.style.setProperty("--y", `${e.clientY - r.top}px`);
        });
    });

    /* ================= MENU: SEÇÃO ATIVA ================= */
    const navLinks = document.querySelectorAll("header nav a");
    const sections = document.querySelectorAll("main[id], section[id]");

    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(a => {
                a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach(s => navObserver.observe(s));

    /* ================= EASTER EGGS ================= */
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function toast(msg) {
        const t = document.createElement("div");
        t.textContent = msg;
        t.setAttribute("role", "status");
        t.style.cssText = [
            "position:fixed", "left:50%", "bottom:30px", "transform:translateX(-50%)",
            "background:#2a2a2a", "color:#eaeaea", "border:1px solid var(--accent)",
            "padding:10px 20px", "border-radius:24px", "font-size:14px",
            "z-index:9999", "opacity:0", "transition:opacity .3s"
        ].join(";");
        document.body.appendChild(t);
        requestAnimationFrame(() => (t.style.opacity = "1"));
        setTimeout(() => {
            t.style.opacity = "0";
            setTimeout(() => t.remove(), 300);
        }, 2500);
    }

    function toggleMatrix() {
        const on = document.documentElement.classList.toggle("matrix");
        toast(on ? I18N.t("toast.matrixOn") : I18N.t("toast.matrixOff"));
        if (themeMeta) themeMeta.content = on ? "#001a0d" : "#1f1f1f";
    }

    // Konami code
    const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    let pos = 0;
    addEventListener("keydown", e => {
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        pos = key === konami[pos] ? pos + 1 : (key === konami[0] ? 1 : 0);
        if (pos === konami.length) {
            toggleMatrix();
            pos = 0;
        }
    });

    // 5 cliques rápidos no logo
    const logo = document.getElementById("logo");
    let clicks = 0;
    let clickTimer;
    if (logo) {
        logo.addEventListener("click", () => {
            clicks++;
            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => (clicks = 0), 1500);
            if (clicks === 5) {
                toggleMatrix();
                clicks = 0;
            }
        });
    }

    // Mensagem para quem abre o DevTools
    console.log(
        "%c" + I18N.t("console.hello"),
        "color:#faa72a;font-size:18px;font-weight:bold"
    );
    console.log(I18N.t("console.cta"));
});