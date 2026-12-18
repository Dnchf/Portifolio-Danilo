(() => {
    const USER = "Dnchf";
    const $ = (id) => document.getElementById(id);
    const I18N = window.SiteI18n || { t: (k) => k, getLang: () => "pt" };

    const perfilTabs = document.querySelectorAll(".perfil-tab");
    const perfilCard = $("perfil-card");
    const paineis = {
        linkedin: $("painel-linkedin"),
        github: $("painel-github")
    };

    perfilTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const alvo = tab.dataset.perfil;

            perfilTabs.forEach((t) => {
                const ativo = t === tab;
                t.classList.toggle("ativo", ativo);
                t.setAttribute("aria-selected", String(ativo));
            });

            Object.entries(paineis).forEach(([chave, painel]) => {
                if (painel) painel.hidden = chave !== alvo;
            });

            if (perfilCard) {
                perfilCard.classList.toggle("modo-gh", alvo === "github");
            }
        });
    });

    /* ---------- Modais dentro do card ---------- */
    document.querySelectorAll("[data-abrir]").forEach((btn) =>
        btn.addEventListener("click", () => {
            const modal = $(btn.dataset.abrir);
            if (!modal) return;
            modal.hidden = false;
            modal.querySelector("[data-fechar]")?.focus();
        })
    );

    document.querySelectorAll("[data-fechar]").forEach((btn) =>
        btn.addEventListener("click", () => (btn.closest(".janela-modal").hidden = true))
    );

    addEventListener("keydown", (e) => {
        if (e.key === "Escape")
            document.querySelectorAll(".janela-modal:not([hidden])").forEach((m) => (m.hidden = true));
    });

    /* ---------- LinkedIn: filtros (Visão geral, Experiência...) ---------- */
    const pills = document.querySelectorAll(".li-pills button");
    const secoes = document.querySelectorAll(".li-sec");
    const corpoLi = document.querySelector(".janela-li .janela-corpo");
    const barraPills = document.querySelector(".li-pills");

    pills.forEach((pill) =>
        pill.addEventListener("click", () => {
            pills.forEach((p) => {
                p.classList.toggle("ativo", p === pill);
                p.setAttribute("aria-pressed", String(p === pill));
            });
            secoes.forEach((s) => (s.hidden = !(pill.dataset.tab === "tudo" || s.dataset.cat === pill.dataset.tab)));
            if (barraPills) corpoLi?.scrollTo({ top: barraPills.offsetTop - 70 });
        })
    );

    /* ---------- GitHub: dados ao vivo (se falhar, fica o conteúdo estático) ---------- */
    const getJSON = (url) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

    // Seguidores
    getJSON(`https://api.github.com/users/${USER}`)
        .then((u) => {
            if ($("gh-followers")) $("gh-followers").textContent = u.followers;
            if ($("gh-following")) $("gh-following").textContent = u.following;
        })
        .catch(() => {});

    // Repositórios mais recentes (renderizados de novo se trocar o idioma)
    let ultimosRepos = null;
    function paintRepos(lista) {
        const box = $("gh-repos");
        if (!box) return;
        box.textContent = "";
        lista.forEach((r) => {
            const a = document.createElement("a");
            a.href = r.html_url;
            a.target = "_blank";
            a.rel = "noopener";
            const nome = document.createElement("strong");
            nome.textContent = r.name;
            const desc = document.createElement("span");
            desc.textContent = r.description || I18N.t("gh.noDesc");
            const meta = document.createElement("small");
            meta.textContent = [r.language, r.stargazers_count ? `★ ${r.stargazers_count}` : ""].filter(Boolean).join(" · ");
            a.append(nome, desc);
            if (meta.textContent) a.append(meta);
            box.append(a);
        });
    }
    getJSON(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`)
        .then((repos) => {
            const lista = repos.filter((r) => !r.fork);
            if (!lista.length) return;
            ultimosRepos = lista;
            paintRepos(lista);
        })
        .catch(() => {});

    // Mapa de contribuições + sequências (textos regravados ao trocar o idioma)
    let diasCache = null;
    let statsCache = null;
    let gridCells = [];

    function fmtLocalDate(iso) {
        const partes = iso.split("-");
        const a = partes[0], m = partes[1], d = partes[2];
        return I18N.getLang() === "en" ? a + "-" + m + "-" + d : d + "/" + m + "/" + a;
    }

    function pintaTitulosDasCelulas() {
        if (!diasCache) return;
        gridCells.forEach((q, idx) => {
            const c = diasCache[idx];
            if (c) q.title = I18N.t("gh.contribTitle", c.count, fmtLocalDate(c.date));
        });
    }

    function atualizaStreak() {
        if (!statsCache) return;
        $("gh-total").textContent = statsCache.total;
        $("gh-total-label").innerHTML = I18N.t("gh.totalLabelLive");
        $("gh-cur").textContent = statsCache.atual;
        $("gh-best").textContent = statsCache.melhor;
    }

    getJSON(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
        .then((d) => {
            const dias = d.contributions;
            if (!Array.isArray(dias) || !dias.length) throw 0;

            const grid = $("gh-grid");
            const vazios = new Date(dias[0].date + "T00:00:00").getDay();
            for (let i = 0; i < vazios; i++) grid.append(document.createElement("i"));

            gridCells = [];
            dias.forEach((c) => {
                const q = document.createElement("i");
                q.className = "n" + (c.level || 0);
                q.title = I18N.t("gh.contribTitle", c.count, fmtLocalDate(c.date));
                gridCells.push(q);
                grid.append(q);
            });

            let total = 0, melhor = 0, corrida = 0;
            dias.forEach((c) => {
                total += c.count;
                corrida = c.count ? corrida + 1 : 0;
                melhor = Math.max(melhor, corrida);
            });

            let atual = 0, i = dias.length - 1;
            if (!dias[i].count) i--;
            for (; i >= 0 && dias[i].count; i--) atual++;

            diasCache = dias;
            statsCache = { total: total, atual: atual, melhor: melhor };
            atualizaStreak();

            const wrap = $("gh-grid-wrap");
            wrap.hidden = false;
            wrap.scrollLeft = wrap.scrollWidth;
        })
        .catch(() => {});

    /* ---------- Idioma trocado: repinta os textos gerados por JS ---------- */
    document.addEventListener("site:langchange", () => {
        if (ultimosRepos) paintRepos(ultimosRepos);
        atualizaStreak();
        pintaTitulosDasCelulas();
    });
})();