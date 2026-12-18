(() => {
    const secao = document.getElementById("habilidades");
    const sticky = secao?.querySelector(".habilidades-sticky");
    const viewport = document.getElementById("habilidades-viewport");
    const trilho = document.getElementById("habilidades-trilho");
    const barra = document.getElementById("hab-progresso-fill");
    const slides = document.querySelectorAll(".habilidade-slide");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!secao || !sticky || !viewport || !trilho || !slides.length || reduceMotion) return;

    let maxTranslate = 0;
    let ticking = false;

    /* ---------- Define a altura da seção de acordo com a largura total dos slides ---------- */
    function recalcularDimensoes() {
        maxTranslate = Math.max(0, trilho.scrollWidth - viewport.clientWidth);
        secao.style.height = `${sticky.offsetHeight + maxTranslate}px`;
        atualizarPosicao();
    }

    /* ---------- Converte o scroll vertical em deslocamento horizontal ---------- */
    function atualizarPosicao() {
        ticking = false;

        const rect = secao.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
        const pistaVertical = secao.offsetHeight - sticky.offsetHeight;

        const bruto = pistaVertical > 0 ? (stickyTop - rect.top) / pistaVertical : 0;
        const progresso = Math.min(1, Math.max(0, bruto));

        trilho.style.transform = `translate3d(${-progresso * maxTranslate}px, 0, 0)`;

        if (barra) {
            const base = 100 / slides.length;
            barra.style.width = `${base + progresso * (100 - base)}%`;
        }

        const indiceAtivo = Math.min(
            slides.length - 1,
            Math.round(progresso * (slides.length - 1))
        );
        slides.forEach((slide, idx) => slide.classList.toggle("ativo", idx === indiceAtivo));
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(atualizarPosicao);
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", recalcularDimensoes);
    window.addEventListener("load", recalcularDimensoes);
    document.fonts?.ready.then(recalcularDimensoes);
    document.addEventListener("site:langchange", recalcularDimensoes);

    recalcularDimensoes();
})();