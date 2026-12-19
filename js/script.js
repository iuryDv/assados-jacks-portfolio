/* ==================================================
   ASSADOS JACK'S
   Script Principal
================================================== */

/* ======================================================
   INICIALIZAÇÃO AOS COM FALLBACK
====================================================== */

document.addEventListener("DOMContentLoaded", () => {

    if (typeof AOS === "undefined") return;

    try {

        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        document.documentElement.classList.add("aos-ready");

    } catch (error) {

        console.warn("Não foi possível inicializar o AOS.", error);

    }

});

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================================
       LOADER OTIMIZADO
    =========================================== */

    const loader = document.querySelector("#loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 600);

    }

/* =========================================================
   BOTÃO VOLTAR AO TOPO — EXCLUSIVO NO RODAPÉ
========================================================= */

const backToTop = document.querySelector("#backToTop");
const backToTopFooter = document.querySelector("#footer");

if (backToTop && backToTopFooter) {

    const footerObserver = new IntersectionObserver(
        ([entry]) => {

            backToTop.classList.toggle(
                "is-visible",
                entry.isIntersecting
            );

        },
        {
            threshold: 0
        }
    );

    footerObserver.observe(backToTopFooter);

    backToTop.addEventListener("click", () => {

        backToTop.classList.remove("is-visible");

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });

}

/* ===========================================
   WHATSAPP FLUTUANTE
=========================================== */

const whatsappFloat =
    document.querySelector(".whatsapp-float");

const whatsappSobreSection =
    document.querySelector("#sobre");

const whatsappFooter =
    document.querySelector("#footer");

/* =====================================
   HEADER
===================================== */

const navbar =
    document.querySelector("#header");


    /* ===========================================
       MENU MOBILE
    =========================================== */

    const menuBtn = document.querySelector("#menu-btn");
    const nav = document.querySelector("#nav");

    let overlay = document.querySelector("#overlay");

    if (!overlay) {

        overlay = document.createElement("div");

        overlay.id = "overlay";

        document.body.appendChild(overlay);

    }


    function fecharMenu() {

        if (nav) {
            nav.classList.remove("active");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

        document.body.classList.remove("menu-open");

        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
        }

    }


    if (menuBtn && nav) {

        menuBtn.addEventListener("click", () => {

            const aberto = nav.classList.toggle("active");

            overlay.classList.toggle("active", aberto);

            document.body.classList.toggle("menu-open", aberto);

            menuBtn.setAttribute(
                "aria-expanded",
                aberto ? "true" : "false"
            );

        });

    }


    if (overlay) {

        overlay.addEventListener("click", fecharMenu);

    }


    /* ===========================================
       FECHAR MENU AO CLICAR EM UM LINK
    =========================================== */

    document.querySelectorAll("#nav a").forEach(link => {

        link.addEventListener("click", () => {

            fecharMenu();

        });

    });


    /* ===========================================
       SCROLL SUAVE
    =========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const alvo = link.getAttribute("href");

            if (!alvo || alvo === "#") return;

            const destino = document.querySelector(alvo);

            if (!destino) return;

            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    /* ===========================================
       FORMULÁRIO
    =========================================== */

    const form = document.getElementById("formAgenda");

    if (form) {

        form.addEventListener("submit", event => {

            event.preventDefault();

            alert("Reserva enviada com sucesso!");

            form.reset();

        });

    }


    /* ===========================================
       MÁSCARA DE TELEFONE
    =========================================== */

    const telefone = document.querySelector('input[type="tel"]');

    if (telefone) {

        telefone.addEventListener("input", function () {

            let valor = this.value.replace(/\D/g, "");

            valor = valor.replace(
                /^(\d{2})(\d)/,
                "($1) $2"
            );

            valor = valor.replace(
                /(\d{5})(\d)/,
                "$1-$2"
            );

            this.value = valor;

        });

    }


    /* ===========================================
       AGENDADOR UNIFICADO - PERF-001.5.3
    =========================================== */

    let frameUnificadoId = null;
    let scrollPendente = false;
    const contadoresPendentes = new Set();

    function agendarFrameUnificado() {
        if (frameUnificadoId !== null) return;

        frameUnificadoId =
            window.requestAnimationFrame(executarFrameUnificado);
    }

    function executarFrameUnificado() {
        frameUnificadoId = null;

        const executarScroll = scrollPendente;
        scrollPendente = false;

        const atualizacoes = [...contadoresPendentes];
        contadoresPendentes.clear();

        if (executarScroll) {
            coordenarScroll();
        }

        atualizacoes.forEach(atualizar => atualizar());
    }

    function agendarContador(atualizar) {
        contadoresPendentes.add(atualizar);
        agendarFrameUnificado();
    }


    /* ===========================================
       CONTADOR ANIMADO
    =========================================== */

    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0 && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const counter = entry.target;

                    const target = Number(
                        counter.dataset.target
                    );

                    if (!Number.isFinite(target)) return;

                    let current = 0;

                    let ultimoValorExibido = counter.textContent;

                    const increment = target / 120;

                    function updateCounter() {

                        current += increment;

                        if (current < target) {

                    const valorExibido = String(
                        Math.floor(current)
                    );

                    if (valorExibido !== ultimoValorExibido) {

                        counter.innerText = valorExibido;

                        ultimoValorExibido = valorExibido;

                    }

                            agendarContador(updateCounter);

                        } else {

                            if (target >= 1000) {

                                counter.innerText =
                                    target.toLocaleString("pt-BR") + "+";

                            } else if (
                                target === 98 ||
                                target === 100
                            ) {

                                counter.innerText =
                                    target + "%";

                            } else {

                                counter.innerText =
                                    target + "+";

                            }

                        }

                    }

                    agendarContador(updateCounter);

                    observer.unobserve(counter);

                });

            }
        );

        counters.forEach(counter => {
            observer.observe(counter);
        });

    }

    /* ===========================================
       VÍDEO HERO
    =========================================== */

    const video = document.querySelector(".hero-video");

    if (video) {

        video.addEventListener("error", () => {

            video.style.display = "none";

            const hero = document.querySelector(".hero");

            if (hero) {

        hero.style.background =
            "url('assets/img/hero/poster.webp') center/cover no-repeat";

            }

        });

    }


    /* ===========================================
       MONTE SEU CHURRASCO
    =========================================== */

    const calcularBtn =
        document.querySelector("#calcularBtn");

    if (calcularBtn) {

        calcularBtn.addEventListener("click", () => {

            const pessoasInput =
                document.querySelector("#pessoas");

            const tipoCarne =
                document.querySelector("#tipoCarne");

            if (!pessoasInput || !tipoCarne) return;

            const pessoas =
                Number(pessoasInput.value);

            const precoKg =
                Number(tipoCarne.value);


            if (!pessoas || pessoas <= 0) {

                alert(
                    "Informe uma quantidade válida."
                );

                pessoasInput.focus();

                return;

            }


            const kgCarne =
                pessoas * 0.4;

            const carvao =
                pessoas * 0.8;

            const bebidas =
                pessoas * 2;

            const valor =
                kgCarne * precoKg;


            const resultadoCarne =
                document.querySelector("#resultadoCarne");

            const resultadoCarvao =
                document.querySelector("#resultadoCarvao");

            const resultadoBebida =
                document.querySelector("#resultadoBebida");

            const resultadoValor =
                document.querySelector("#resultadoValor");


            if (resultadoCarne) {

                resultadoCarne.textContent =
                    `${kgCarne.toFixed(1)} kg`;

            }


            if (resultadoCarvao) {

                resultadoCarvao.textContent =
                    `${carvao.toFixed(1)} kg`;

            }


            if (resultadoBebida) {

                resultadoBebida.textContent =
                    `${bebidas} unidades`;

            }


            if (resultadoValor) {

                resultadoValor.textContent =
                    `R$ ${valor.toFixed(2)}`;

            }

        });

    }


    /* ===========================================
       RESERVA PELO WHATSAPP
    =========================================== */

    const reservaForm =
        document.querySelector("#reservaForm");

    if (reservaForm) {

        reservaForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();


                const nome =
                    document.querySelector("#nome")?.value || "";

                const telefoneReserva =
                    document.querySelector("#telefone")?.value || "";

                const data =
                    document.querySelector("#data")?.value || "";

                const hora =
                    document.querySelector("#hora")?.value || "";

                const pessoasReserva =
                    document.querySelector("#pessoasReserva")?.value || "";

                const observacoes =
                    document.querySelector("#observacoes")?.value || "";


                const mensagem =
                    `Olá, Visitante!

                    Estou testando o formulário de reserva do projeto
                    demonstrativo Assados Jack's.

                    DEMONSTRAÇÃO DE PORTFÓLIO
                    Esta mensagem não representa uma reserva comercial.

                    Nome: ${nome}

                    Telefone: ${telefoneReserva}

                    Data: ${data}

                    Horário: ${hora}

                    Pessoas: ${pessoasReserva}

                    Observações:
                    ${observacoes}`;


                const numero =
                    "5531975079621";


                const url =
                    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;


                window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                );

            }
        );

    }

    /* =========================================
    BARRA DE PROGRESSO
    ========================================= */

const progressBar =
    document.querySelector("#progress-bar");

let ultimoProgresso = null;

/* =====================================
   SCROLL COORDINATOR - PERF-001.4
===================================== */

function coordenarScroll() {

    /* FASE 1 - LEITURAS DO DOM */

    const scrollY = window.scrollY;

    const alturaViewport =
        window.innerHeight;

    let mostrarWhatsApp = false;
    let progresso = 0;

    const possuiWhatsApp =
        whatsappFloat &&
        whatsappSobreSection &&
        whatsappFooter;

    if (possuiWhatsApp) {

        const sobreTop =
            whatsappSobreSection
                .getBoundingClientRect().top;

        const footerTop =
            whatsappFooter
                .getBoundingClientRect().top;

        mostrarWhatsApp =
            sobreTop <= alturaViewport * 0.25 &&
            footerTop > alturaViewport + 100;

    }

    const headerRolado = scrollY > 80;

    if (progressBar) {

        const scrollTop =
            scrollY ||
            document.documentElement.scrollTop;

        const alturaRolavel =
            document.documentElement.scrollHeight -
            alturaViewport;

        if (alturaRolavel > 0) {

            progresso = Math.max(
                0,
                Math.min(
                    scrollTop / alturaRolavel,
                    1
                )
            );

        }

    }

    /* FASE 2 - ESCRITAS NO DOM */

    if (possuiWhatsApp) {

        if (
            whatsappFloat.classList.contains(
                "is-visible"
            ) !== mostrarWhatsApp
        ) {

            whatsappFloat.classList.toggle(
                "is-visible",
                mostrarWhatsApp
            );

        }

    }

    if (navbar) {

        if (
            navbar.classList.contains(
                "scrolled"
            ) !== headerRolado
        ) {

            navbar.classList.toggle(
                "scrolled",
                headerRolado
            );

        }

    }

    if (
        progressBar &&
        progresso !== ultimoProgresso
    ) {

        progressBar.style.transform =
            `scaleX(${progresso})`;

        ultimoProgresso = progresso;

    }

}

function agendarScroll() {

    scrollPendente = true;
    agendarFrameUnificado();

}

window.addEventListener(
    "scroll",
    agendarScroll,
    { passive: true }
);

window.addEventListener(
    "resize",
    agendarScroll,
    { passive: true }
);

coordenarScroll();

    /* ===========================================
       ESC PARA FECHAR MENU MOBILE
    =========================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            fecharMenu();

        }

    });


    /* ===========================================
       AJUSTE DO MENU AO VOLTAR PARA DESKTOP
    =========================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 992) {

            fecharMenu();

        }

    });

});