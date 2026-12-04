document.documentElement.classList.add('js-enabled');

const TRANSLATIONS = {
    es: {
        'nav.home': 'Inicio',
        'nav.about': 'Acerca de',
        'nav.skills': 'Habilidades',
        'nav.projects': 'Proyectos',
        'nav.contact': 'Contacto',
        'hero.status': 'Disponible para nuevos proyectos',
        'hero.subtitle': 'Desarrollador de Software enfocado en construir aplicaciones web claras, funcionales y escalables — desde interfaces modernas hasta lógica back-end y bases de datos.',
        'hero.ctaProjects': 'Ver proyectos',
        'hero.ctaContact': 'Contáctame',
        'terminal.hint': 'Terminal interactiva',
        'terminal.try': 'Prueba:',
        'terminal.greeting': "Hola, mundo. Bienvenido a mi portafolio. Escribe 'help' para ver comandos.",
        'about.title': 'Acerca de Mí',
        'about.p1': 'Hola, soy <strong>Diego Armando Diaz</strong>, un apasionado por el aprendizaje continuo y la resolución de problemas a través del código.',
        'about.p2': 'Me motiva construir, mejorar y aportar valor real en cada proyecto. Disfruto enfrentar nuevos desafíos técnicos, colaborar en equipo y transformar ideas en soluciones web sólidas y fáciles de usar.',
        'about.h1': 'Interfaces semánticas, responsivas e interactivas con HTML5, CSS3 y JavaScript.',
        'about.h2': 'Lógica de negocio robusta y servicios escalables con Java, Spring Boot y MySQL.',
        'about.h3': 'Control de versiones con Git y GitHub para trabajar de forma ordenada y colaborativa.',
        'skills.title': 'Habilidades',
        'skills.all': 'Todas',
        'skills.data': 'Datos & Tools',
        'skills.js': 'Creo interactividad y dinamismo en las páginas web para ofrecer una experiencia fluida.',
        'skills.html': 'Estructuro el contenido de los sitios web de manera clara, accesible y semántica.',
        'skills.css': 'Diseño estilos visuales atractivos y adaptables para interfaces modernas y responsivas.',
        'skills.java': 'Programo la lógica y funcionalidades de mis aplicaciones de manera eficiente y escalable.',
        'skills.spring': 'Construyo aplicaciones web robustas, gestionando servicios y conectando el back-end con bases de datos.',
        'skills.mysql': 'Organizo y gestiono datos relacionales para que la información sea accesible y segura.',
        'skills.github': 'Mantengo el control de versiones y colaboro de manera ordenada en mis proyectos.',
        'projects.title': 'Proyectos',
        'projects.live': 'En línea',
        'projects.colombiaDesc': 'Sistema web que consume la API de Colombia para consultar información sobre regiones, presidentes y otros datos relevantes mediante una interfaz interactiva y fácil de usar.',
        'projects.bankDesc': 'Simulación de un sistema bancario en entorno web. Permite a los usuarios registrarse, iniciar sesión, realizar transacciones financieras y consultar extractos mensuales.',
        'projects.demo': 'Probar proyecto ↗',
        'contact.title': 'Contacto',
        'contact.heading': '¿Tienes una oportunidad o proyecto en mente?',
        'contact.desc': 'Estoy abierto a conversar sobre vacantes de desarrollo, colaboraciones o nuevos retos técnicos.',
        'contact.copy': 'Copiar',
        'contact.copied': '¡Copiado!',
        'footer.copy': '© 2026 Diego Armando Diaz',
        'cmd.help': 'Comandos disponibles: help, whoami, skills, projects, contact, clear',
        'cmd.whoami': 'Diego Armando Diaz — Desarrollador de Software (Frontend & Backend).',
        'cmd.skills': 'Frontend: HTML5, CSS3, JavaScript | Backend: Java, Spring Boot | Datos & Tools: MySQL, GitHub',
        'cmd.projects': '1) Sistema API Colombia  2) Sistema de Operaciones Bancarias (usa los enlaces de abajo para probarlos)',
        'cmd.contact': 'Email: dieguito2456@gmail.com | GitHub: github.com/DiegoDiaz0827',
        'cmd.unknown': 'Comando no reconocido. Escribe "help" para ver las opciones.'
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'hero.status': 'Open to new opportunities',
        'hero.subtitle': 'Software Developer focused on building clean, functional, and scalable web applications — from modern interfaces to back-end logic and databases.',
        'hero.ctaProjects': 'View projects',
        'hero.ctaContact': 'Contact me',
        'terminal.hint': 'Interactive terminal',
        'terminal.try': 'Try:',
        'terminal.greeting': "Hello, world. Welcome to my portfolio. Type 'help' to see available commands.",
        'about.title': 'About Me',
        'about.p1': "Hi, I'm <strong>Diego Armando Diaz</strong>, passionate about continuous learning and solving real problems through code.",
        'about.p2': 'I love building, improving, and delivering real value in every project. I enjoy taking on new technical challenges, working in teams, and turning ideas into reliable, user-friendly web solutions.',
        'about.h1': 'Semantic, responsive, and interactive interfaces built with HTML5, CSS3, and JavaScript.',
        'about.h2': 'Robust business logic and scalable services using Java, Spring Boot, and MySQL.',
        'about.h3': 'Clean version control and team collaboration workflows with Git and GitHub.',
        'skills.title': 'Skills',
        'skills.all': 'All',
        'skills.data': 'Data & Tools',
        'skills.js': 'Building interactive and dynamic web experiences that feel fast and intuitive.',
        'skills.html': 'Structuring web content clearly with accessibility and semantic markup in mind.',
        'skills.css': 'Crafting clean, adaptable, and responsive visual layouts for modern screens.',
        'skills.java': 'Writing efficient, maintainable application logic and back-end features.',
        'skills.spring': 'Building robust web applications, managing services, and connecting back-end APIs with databases.',
        'skills.mysql': 'Designing and managing relational data so information stays structured and reliable.',
        'skills.github': 'Managing version control and collaborating smoothly across repositories.',
        'projects.title': 'Projects',
        'projects.live': 'Live',
        'projects.colombiaDesc': 'Web application consuming the Colombia API to explore information about regions, presidents, and key country data through an intuitive interactive interface.',
        'projects.bankDesc': 'Web-based banking operations simulator allowing users to register, sign in, perform financial transactions, and check monthly account statements.',
        'projects.demo': 'Live demo ↗',
        'contact.title': 'Contact',
        'contact.heading': 'Have a role or project in mind?',
        'contact.desc': "I'm open to discussing software development opportunities, collaborations, or new technical challenges.",
        'contact.copy': 'Copy',
        'contact.copied': 'Copied!',
        'footer.copy': '© 2026 Diego Armando Diaz',
        'cmd.help': 'Available commands: help, whoami, skills, projects, contact, clear',
        'cmd.whoami': 'Diego Armando Diaz — Software Developer (Frontend & Backend).',
        'cmd.skills': 'Frontend: HTML5, CSS3, JavaScript | Backend: Java, Spring Boot | Data & Tools: MySQL, GitHub',
        'cmd.projects': '1) Sistema API Colombia  2) Banking Operations System (see cards below for live demos)',
        'cmd.contact': 'Email: dieguito2456@gmail.com | GitHub: github.com/DiegoDiaz0827',
        'cmd.unknown': 'Command not found. Type "help" for available commands.'
    }
};

let currentLang = 'es';
let typingTimer = null;

function startTypingEffect(text) {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    clearTimeout(typingTimer);
    typingElement.textContent = '';
    let index = 0;

    function step() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            typingTimer = setTimeout(step, 32);
        }
    }

    step();
}

function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!dict[key]) return;
        if (key === 'about.p1') {
            el.innerHTML = dict[key];
        } else {
            el.textContent = dict[key];
        }
    });

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.innerHTML =
            lang === 'es'
                ? '<span class="lang-active">ES</span> / <span>EN</span>'
                : '<span>ES</span> / <span class="lang-active">EN</span>';
    }

    startTypingEffect(dict['terminal.greeting']);
}

function runTerminalCommand(rawCmd) {
    const output = document.getElementById('terminal-output');
    if (!output) return;

    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
        output.innerHTML = '';
        return;
    }

    const dict = TRANSLATIONS[currentLang];
    const responseMap = {
        help: dict['cmd.help'],
        whoami: dict['cmd.whoami'],
        skills: dict['cmd.skills'],
        ls: dict['cmd.skills'],
        projects: dict['cmd.projects'],
        contact: dict['cmd.contact']
    };

    const reply = responseMap[cmd] || `${dict['cmd.unknown']} (${cmd})`;

    const entry = document.createElement('div');
    entry.className = 'terminal-entry';

    const echoLine = document.createElement('div');
    echoLine.className = 'cmd-echo';
    echoLine.textContent = `user@portafolio:~$ ${cmd}`;

    const replyLine = document.createElement('div');
    replyLine.className = 'cmd-reply';
    replyLine.textContent = reply;

    entry.appendChild(echoLine);
    entry.appendChild(replyLine);
    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);

    // Language toggle
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'es' ? 'en' : 'es');
        });
    }

    // Mobile menu
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Interactive terminal form & quick chips
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    if (terminalForm && terminalInput) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            runTerminalCommand(terminalInput.value);
            terminalInput.value = '';
        });
    }

    document.querySelectorAll('.chip[data-cmd]').forEach((chip) => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            runTerminalCommand(cmd);
            if (terminalInput) terminalInput.focus();
        });
    });

    // Skills filter tabs
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            skillCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                const show = filter === 'all' || category === filter;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    // Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email');
            if (!email) return;

            try {
                await navigator.clipboard.writeText(email);
                copyBtn.textContent = TRANSLATIONS[currentLang]['contact.copied'];
                setTimeout(() => {
                    copyBtn.textContent = TRANSLATIONS[currentLang]['contact.copy'];
                }, 1800);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Active nav link highlight on scroll
    const sections = document.querySelectorAll('main section[id]');
    const navAnchors = document.querySelectorAll('.nav-link');
    if ('IntersectionObserver' in window && sections.length) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        navAnchors.forEach((a) => {
                            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );
        sections.forEach((sec) => navObserver.observe(sec));
    }
});
