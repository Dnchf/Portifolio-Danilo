/* ============================================================
   i18n.js — Modo bilíngue (PT-BR / EN) do portfólio
   Expõe window.SiteI18n com t(), getLang(), setLang() e apply().
   Elementos recebem atributos: data-i18n, data-i18n-html,
   data-i18n-title, data-i18n-aria-label e data-i18n-datanome.
   ============================================================ */
(function () {
    'use strict';

    /* Chaves em [pt, en] */
    var DICT = {
        /* -------- Navegação / header -------- */
        'nav.sobre': ['Sobre Mim', 'About Me'],
        'nav.habilidades': ['Habilidades', 'Skills'],
        'nav.projetos': ['Projetos', 'Projects'],
        'nav.contatos': ['Contatos', 'Contact'],
        'nav.experiencias': ['Experiências', 'Experience'],
        'lang.groupAria': ['Idioma', 'Language'],
        'lang.ptTitle': ['Exibir site em português', 'Show the site in Portuguese'],
        'lang.enTitle': ['Exibir site em inglês', 'Show the site in English'],
        'btn.close': ['Fechar', 'Close'],
        'li.filterAria': ['Filtrar perfil', 'Filter profile'],

        /* -------- Hero (digitação) -------- */
        'hero.t1': ['Estudante de Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development Student'],
        'hero.t2': ['Apaixonado por tecnologia e inovação', 'Passionate about technology and innovation'],
        'hero.t3': ['Futuro Desenvolvedor Full Stack', 'Future Full Stack Developer'],

        /* -------- Sobre -------- */
        'sobre.title': ['Sobre Mim', 'About Me'],
        'sobre.nomeHtml': ['Sou <br><span>Danilo Fonseca</span>', 'Hi, I\u2019m <br><span>Danilo Fonseca</span>'],
        'sobre.p1': [
            'Analista e Desenvolvedor de Sistemas e entusiasta da tecnologia. Tenho experiência com suporte técnico e desenvolvimento de projetos utilizando HTML, CSS, JavaScript, Python e SQL. Estou sempre buscando aprender novas tecnologias, desenvolver minhas habilidades e transformar ideias em soluções práticas.',
            'Systems Analyst and Developer and a technology enthusiast. I have experience with technical support and with building projects using HTML, CSS, JavaScript, Python and SQL. I\u2019m always looking to learn new technologies, improve my skills and turn ideas into practical solutions.'
        ],

        /* -------- Abas de perfil -------- */
        'tabs.aria': ['Alternar perfil profissional', 'Switch professional profile'],
        'tabs.liTitle': ['Ver LinkedIn', 'View LinkedIn'],
        'tabs.ghTitle': ['Ver GitHub', 'View GitHub'],

        /* -------- Painel LinkedIn -------- */
        'panel.liAria': ['Meu perfil no LinkedIn', 'My LinkedIn profile'],
        'panel.liRegion': ['Perfil do LinkedIn, role para ver mais', 'LinkedIn profile, scroll for more'],
        'li.aboutP': [
            'Analista e desenvolvedor de sistemas em formação e entusiasta da tecnologia. Tenho experiência com suporte técnico e com projetos em HTML, CSS, JavaScript, Python e SQL. Estou sempre aprendendo, evoluindo e transformando ideias em soluções práticas.',
            'Systems analyst and developer in training and technology enthusiast. I have experience with technical support and projects in HTML, CSS, JavaScript, Python and SQL. Always learning, evolving and turning ideas into practical solutions.'
        ],
        'li.avatarAlt': ['Foto de Danilo Fonseca', 'Photo of Danilo Fonseca'],
        'li.headline': ['Analista de sistemas | Python \u2022 C# \u2022 SQL \u2022 JavaScript \u2022 HTML/CSS \u2022 Node.js', 'Systems Analyst | Python \u2022 C# \u2022 SQL \u2022 JavaScript \u2022 HTML/CSS \u2022 Node.js'],
        'li.local': ['Itapecerica da Serra, São Paulo, Brasil \u00b7', 'Itapecerica da Serra, São Paulo, Brazil \u00b7'],
        'contact.info': ['Dados de contato', 'Contact info'],
        'li.connections': ['Mais de 500 conexões', '500+ connections'],
        'pill.overview': ['Visão geral', 'Overview'],
        'pill.experience': ['Experiência', 'Experience'],
        'pill.education': ['Formação', 'Education'],
        'pill.skills': ['Competências', 'Skills'],
        'li.openToWork': ['Buscando emprego \u00b7 Apenas recrutadores', 'Open to work \u00b7 Recruiters only'],
        'li.jobMeta': ['São Paulo, Brasil \u00b7 Presencial \u00b7 Híbrido', 'São Paulo, Brazil \u00b7 On-site \u00b7 Hybrid'],
        'li.showDetails': ['Exibir detalhes', 'Show details'],
        'sec.about': ['Sobre', 'About'],
        'sec.experience': ['Experiência', 'Experience'],
        'sec.education': ['Formação', 'Education'],
        'sec.skills': ['Competências', 'Skills'],
        'exp.role': ['Estagiário de Suporte de TI', 'IT Support Intern'],
        'exp.org': ['Prefeitura Municipal de Itapecerica da Serra \u00b7 UBS', 'Itapecerica da Serra City Hall \u00b7 UBS'],
        'exp.desc': ['Suporte em hardware, software e infraestrutura de redes.', 'Hardware, software and network infrastructure support.'],
        'edu.course': ['Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development'],
        'edu.course2': ['Ensino Técnico em Logística', 'Technical Course in Logistics'],
        'edu.completed': ['Concluído', 'Completed'],
        'skill.support': ['Suporte técnico', 'Tech support'],

        /* -------- Modais do LinkedIn -------- */
        'modal.email': ['E-mail:', 'Email:'],
        'modal.resume': ['Currículo:', 'Resume:'],
        'modal.resumeLink': ['Abrir currículo em PDF \u2197', 'Open resume in PDF \u2197'],
        'modal.location': ['Localização:', 'Location:'],
        'modal.jobsTitle': ['Preferências de emprego', 'Job preferences'],
        'modal.roles': ['Cargos:', 'Roles:'],
        'modal.rolesVal': ['Desenvolvedor Júnior, Analista de Sistemas Júnior, Estágio em Desenvolvimento.', 'Junior Developer, Junior Systems Analyst, Development Internship.'],
        'modal.models': ['Modelos:', 'Work models:'],
        'modal.modelsVal': ['Presencial, Híbrido.', 'On-site, Hybrid.'],
        'modal.locations': ['Localidades:', 'Locations:'],
        'modal.locationsVal': ['São Paulo e Região Metropolitana.', 'São Paulo and Metropolitan Region.'],

        /* -------- Painel GitHub -------- */
        'panel.ghAria': ['Meu perfil no GitHub', 'My GitHub profile'],
        'panel.ghRegion': ['Perfil do GitHub, role para ver mais', 'GitHub profile, scroll for more'],
        'gh.avatarAlt': ['Foto de perfil do GitHub', 'GitHub profile photo'],
        'gh.bio': ['Estudante de Análise e Desenvolvimento de Sistemas | Apaixonado por tecnologia, programação e inovação.', 'Systems Analysis and Development student | Passionate about technology, programming and innovation.'],
        'gh.badgeOriginValue': ['Brasil', 'Brazil'],
        'gh.aboutH4': ['\ud83d\udd77\ufe0f Sobre mim', '\ud83d\udd77\ufe0f About me'],
        'gh.aboutP': [
            'Estudante de Análise e Desenvolvimento de Sistemas, movido pela paixão por tecnologia e pela vontade de transformar ideias em soluções reais. Construindo meu caminho rumo ao Full Stack, um commit de cada vez.',
            'Systems Analysis and Development student, driven by a love for technology and the drive to turn ideas into real solutions. Building my path toward Full Stack, one commit at a time.'
        ],
        'gh.streakH4': ['\ud83d\udd25 Consistência', '\ud83d\udd25 Consistency'],
        'gh.streakCur': ['sequência atual<br>(dias)', 'current streak<br>(days)'],
        'gh.streakBest': ['maior sequência<br>(dias)', 'best streak<br>(days)'],
        'gh.totalLabelInitial': ['contribuições<br>(dado de 10/12/2026)', 'contributions<br>(data from 10/12/2026)'],
        'gh.totalLabelLive': ['contribuições<br>(último ano)', 'contributions<br>(last year)'],
        'gh.gridAria': ['Mapa de contribuições do último ano', 'Contribution map for the last year'],
        'gh.reposH4': ['\ud83d\udce6 Repositórios', '\ud83d\udce6 Repositories'],
        'gh.repoDesc.thissite': ['Este site.', 'This site.'],
        'gh.repoDesc.padaria': ['Site de uma padaria fictícia.', 'A fictional bakery website.'],
        'gh.repoDesc.spotify': ['Interface inspirada no Spotify.', 'Spotify-inspired interface.'],
        'gh.whereH4': ['\ud83c\udf10 Onde me encontrar', '\ud83c\udf10 Where to find me'],
        'gh.quote': ['\ud83d\udd77\ufe0f "Nosso lugar ao Sol sempre foi mais quente." \ud83d\udd77\ufe0f', '\ud83d\udd77\ufe0f "Our place in the Sun has always been warmer." \ud83d\udd77\ufe0f'],
        'gh.followers': ['seguidores', 'followers'],
        'gh.following': ['seguindo', 'following'],
        'gh.noDesc': ['Sem descrição ainda.', 'No description yet.'],
        'gh.contribTitle': ['{0} contribuições em {1}', '{0} contributions on {1}'],

        /* -------- Habilidades -------- */
        'hab.title': ['Habilidades', 'Skills'],
        'hab.dev.h3': ['Desenvolvimento', 'Development'],
        'hab.dev.p': [
            'É aqui que as ideias saem do papel. Uso HTML5, CSS3, JavaScript e TypeScript para dar cara e movimento às interfaces, Node.js nos bastidores e integração de APIs para colocar inteligência e automação nos meus projetos.',
            'This is where ideas take shape. I use HTML5, CSS3, JavaScript and TypeScript to give interfaces identity and motion, Node.js behind the scenes and API integrations to add intelligence and automation to my projects.'
        ],
        'hab.data.h3': ['Dados', 'Data'],
        'hab.data.p': [
            'Transformo dados brutos em estrutura e visualização. Uso SQL, bancos de dados relacionais e Python para organizar e cruzar informações, criando painéis e indicadores com Power BI e Excel Avançado.',
            'I turn raw data into structure and visualization. Using SQL, relational databases and Python, I organize and cross-reference information, creating dashboards and indicators with Power BI and advanced Excel.'
        ],
        'hab.infra.h3': ['INFRA &amp; <br>CLOUD', 'INFRA &amp; <br>CLOUD'],
        'hab.infra.p': [
            'Base prática de como tudo roda por baixo dos panos: suporte técnico (Help Desk), diagnóstico de hardware e software, redes, cabeamento estruturado e noções de Cloud Computing e cibersegurança.',
            'Hands-on understanding of how everything works under the hood: technical support (Help Desk), hardware and software diagnostics, networking, structured cabling and fundamentals of Cloud Computing and cybersecurity.'
        ],
        'hab.systems.h3Html': ['SISTEMAS <br>&amp; ANÁLISE', 'SYSTEMS <br>&amp; ANALYSIS'],
        'hab.systems.p': [
            'Antes de partir para o código, penso na lógica do negócio. Faço levantamento de requisitos, modelagem (UML e BPMN), casos de teste e organização de fluxos com Kanban, sistemas ERP e boas práticas de LGPD.',
            'Before diving into code, I think through the business logic. I handle requirements gathering, modeling (UML and BPMN), test cases and flow organization with Kanban, ERP systems and LGPD best practices.'
        ],
        'hab.card.erp': ['Sistemas ERP', 'ERP Systems'],
        'hab.card.cyber': ['Cibersegurança', 'Cybersecurity'],
/* -------- Projetos -------- */
        'proj.title': ['Projetos', 'Projects'],
        'proj.btnGithub': ['GitHub do projeto', 'Project GitHub'],
        'proj.btnDemo': ['Sistema funcionando', 'Live demo'],

        /* LiveCOM */
        'proj.livecom.aria': ['Projeto LiveCOM', 'LiveCOM project'],
        'proj.livecom.chipsAria': ['Tecnologias do LiveCOM', 'LiveCOM technologies'],
        'proj.livecom.p': [
            'Sistema de gestão operacional para eventos, desenvolvido em equipe com foco em organização e agilidade. Conta com banco de dados em PocketBase e fallback offline com localStorage.',
            'Event operations management system developed as a team, focused on organization and agility. Powered by a PocketBase database with an offline localStorage fallback.'
        ],
        'proj.altLivecom': ['Prévia do sistema LiveCOM', 'LiveCOM system preview'],

        /* Pão de Cada Dia */
        'proj.padaria.aria': ['Projeto Pão de Cada Dia', 'Pão de Cada Dia project'],
        'proj.padaria.chipsAria': ['Tecnologias do Pão de Cada Dia', 'Pão de Cada Dia technologies'],
        'proj.padaria.p': [
            'Vitrine digital responsiva para uma padaria artesanal, equipada com um chatbot integrado à API do Gemini que funciona tanto online quanto offline. Construída com HTML5, CSS3 e JavaScript.',
            'Responsive digital storefront for an artisan bakery, equipped with a Gemini API-integrated chatbot that works both online and offline. Built with HTML5, CSS3 and JavaScript.'
        ],
        'proj.altPadaria': ['Prévia do site Pão de Cada Dia', 'Pão de Cada Dia website preview'],

        /* Pêssego */
        'proj.pessego.aria': ['Projeto Pêssego - Setembro Amarelo', 'Pêssego - Yellow September project'],
        'proj.pessego.sub': ['· Setembro Amarelo', '· Yellow September'],
        'proj.pessego.chipsAria': ['Tecnologias do projeto Pêssego', 'Pêssego project technologies'],
        'proj.pessego.p': [
            'Landing page ilustrada da campanha Setembro Amarelo, unindo design e sensibilidade em torno da saúde mental, com o pêssego como símbolo da causa.',
            'Illustrated landing page for the Yellow September campaign, combining design and sensitivity around mental health, featuring the peach as a symbol of the cause.'
        ],
        'proj.altPessego': ['Prévia da campanha Setembro Amarelo', 'Yellow September campaign preview'],


      
/* -------- Experiências -------- */
        'exp.title': ['Experiências', 'Experience'],
        'exp.role1': ['Estagiário de Análise de Sistemas', 'Systems Analysis Intern'],
        'exp.desc1': [
            'Presto suporte técnico resolvendo falhas de <strong>hardware, software e sistemas corporativos</strong>, além de atuar na configuração de equipamentos, <strong>infraestrutura de redes</strong> e <strong>cabeamento estruturado</strong>. Também apoio a operação e manutenção de sistemas aplicando <strong>lógica de programação</strong> e conhecimentos de <strong>banco de dados</strong>.',
            'I provide technical support resolving <strong>hardware, software and corporate system</strong> issues, as well as handling equipment configuration, <strong>network infrastructure</strong> and <strong>structured cabling</strong>. I also support system operations and maintenance by applying <strong>programming logic</strong> and <strong>database</strong> knowledge.'
        ],
        'exp.role2': ['Aprendiz Administrativo', 'Administrative Apprentice'],
        'exp.desc2': [
            'Atuei no setor de manutenção com <strong>controle de estoque</strong>, lançamento de notas fiscais em <strong>sistema ERP</strong> e organização de documentos com foco em <strong>rastreabilidade</strong>, além de apoiar os processos internos e prestar <strong>suporte básico de TI</strong>.',
            'I worked in the maintenance department handling <strong>inventory control</strong>, invoice entry in an <strong>ERP system</strong> and document organization focused on <strong>traceability</strong>, as well as supporting internal processes and providing <strong>basic IT support</strong>.'
        ],






        /* -------- Contatos -------- */
        'cont.title': ['Contatos', 'Contact'],
        'cont.h3': ['Entre em contato comigo!', 'Get in touch with me!'],
        'cont.email': ['E-mail', 'Email'],
        
                'cont.to': ['Para:', 'To:'],
        'cont.subjectLabel': ['Assunto:', 'Subject:'],
        'cont.messageLabel': ['Mensagem:', 'Message:'],
        'cont.subjectDefault': ['Olá estou entrando em contato com você, vim pelo seu site portfólio', 'Hello, I am contacting you because I came from your portfolio website'],
        'cont.bodyPh': ['Escreva mais detalhes aqui (opcional)', 'Add more details here (optional)'],
        'cont.send': ['Enviar mensagem', 'Send message'],
        'cont.copyEmail': ['Copiar e-mail', 'Copy email'],
        'cont.sentToast': ['Abrindo seu e-mail para enviar…', 'Opening your email to send…'],
        'cont.copiedToast': ['E-mail copiado para a área de transferência!', 'Email copied to clipboard!'],
        'cont.social': ['Ou me encontre em:', 'Or find me on:'],
        'cont.aviso': ['O envio abre o seu aplicativo de e-mail padrão já com tudo preenchido — é rapidinho!', 'Sending opens your default email app with everything filled in — quick and easy!'],


        /* -------- Extras -------- */
        'loader.loading': ['Carregando', 'Loading'],
        '_title': ['Danilo Fonseca | Portfólio', 'Danilo Fonseca | Portfolio'],
        'meta.description': ['Portfólio de Danilo Fonseca, estudante de Análise e Desenvolvimento de Sistemas: projetos, habilidades e contatos.', 'Portfolio of Danilo Fonseca, Systems Analysis and Development student: projects, skills and contacts.'],
        'meta.ogDescription': ['Estudante de ADS e desenvolvedor júnior. Veja meus projetos.', 'ADS student and junior developer. Check out my projects.'],
        'toast.matrixOn': ['Modo matrix ativado \ud83d\udfe2', 'Matrix mode activated \ud83d\udfe2'],
        'toast.matrixOff': ['De volta ao laranja \ud83d\udfe0', 'Back to orange \ud83d\udfe0'],
        'console.hello': ['Ei, curioso \ud83d\udc40', 'Hey, curious \ud83d\udc40'],
        'console.cta': ['Gostou do código? Me chama no GitHub: github.com/Dnchf', 'Liked the code? Reach me on GitHub: github.com/Dnchf']
    };

    var STORAGE_KEY = 'df-lang';
    var CURRENT = 'pt';

    function readStored() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            if (v === 'pt' || v === 'en') return v;
        } catch (e) {}
        return 'pt';
    }

    function t(key) {
        var entry = DICT[key];
        if (!entry) return key;
        var value = entry[CURRENT === 'en' ? 1 : 0];
        var args = Array.prototype.slice.call(arguments, 1);
        if (!args.length || typeof value !== 'string') return value;
        return value.replace(/\{(\d+)\}/g, function (_, idx) {
            return args[Number(idx)] !== undefined ? args[Number(idx)] : '';
        });
    }

    function getLang() { return CURRENT; }

    function setLang(lang, persist) {
        if (lang !== 'pt' && lang !== 'en') return;
        CURRENT = lang;
        if (persist !== false) {
            try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
        }
        apply();
        document.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang: lang }, bubbles: false }));
    }

    /* Aplica traduções no DOM inteiro (funciona também em nós criados depois) */
    function apply(root) {
        var scope = root || document;

        scope.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
        });
        scope.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
            el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
        });
        scope.querySelectorAll('[data-i18n-datanome]').forEach(function (el) {
            el.setAttribute('data-nome', t(el.getAttribute('data-i18n-datanome')));
        });

        scope.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
        });

        if (!root) {
            document.documentElement.lang = CURRENT === 'en' ? 'en' : 'pt-BR';
            document.title = t('_title');
            var md = document.querySelector('meta[name="description"]');
            if (md) md.setAttribute('content', t('meta.description'));
            var og = document.querySelector('meta[property="og:description"]');
            if (og) og.setAttribute('content', t('meta.ogDescription'));

            /* Botões do seletor de idioma */
            document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
                var pressed = btn.getAttribute('data-lang-btn') === CURRENT;
                btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
                btn.classList.toggle('ativo', pressed);
            });
        }
    }

    /* ---------- Inicialização imediata (script carregado no fim do body) ---------- */
    CURRENT = readStored();
    apply();

    /* Wire dos botões PT/EN */
    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lang-btn]');
        if (!btn) return;
        setLang(btn.getAttribute('data-lang-btn'));
    });

    /* API pública */
    window.SiteI18n = {
        t: t,
        getLang: getLang,
        setLang: setLang,
        apply: apply,
        languages: ['pt', 'en']
    };
})();
