const originsSection = document.querySelector(".origins");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (originsSection && "IntersectionObserver" in window && !prefersReducedMotion) {
    originsSection.classList.add("origins--reveal-ready");

    const originsObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            originsSection.classList.add("is-visible");
            originsObserver.disconnect();
        }
    }, { threshold: 0.2 });

    originsObserver.observe(originsSection);
}

const historyEntries = document.querySelectorAll(".history__entry");

if (historyEntries.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const historyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                historyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    historyEntries.forEach((entry) => {
        entry.classList.add("history__entry--reveal-ready");
        historyObserver.observe(entry);
    });
}

const bushidoItems = document.querySelectorAll(".bushido__item");

if (bushidoItems.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const bushidoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                bushidoObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    bushidoItems.forEach((item) => {
        item.classList.add("bushido__item--reveal-ready");
        bushidoObserver.observe(item);
    });
}

const equipmentItems = document.querySelectorAll(".equipment__item");

if (equipmentItems.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const equipmentObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                equipmentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    equipmentItems.forEach((item) => {
        item.classList.add("equipment__item--reveal-ready");
        equipmentObserver.observe(item);
    });
}

const lifeCards = document.querySelectorAll(".life__card");

if (lifeCards.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const lifeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                lifeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    lifeCards.forEach((card) => {
        card.classList.add("life__card--reveal-ready");
        lifeObserver.observe(card);
    });
}

const legendsCards = document.querySelectorAll(".legends__card");

if (legendsCards.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const legendsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                legendsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    legendsCards.forEach((card) => {
        card.classList.add("legends__card--reveal-ready");
        legendsObserver.observe(card);
    });
}

const legacyItems = document.querySelectorAll(".legacy__item");

if (legacyItems.length && "IntersectionObserver" in window && !prefersReducedMotion) {
    const legacyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                legacyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    legacyItems.forEach((item) => {
        item.classList.add("legacy__item--reveal-ready");
        legacyObserver.observe(item);
    });
}

const finaleContent = document.querySelector(".finale__content");

if (finaleContent && "IntersectionObserver" in window && !prefersReducedMotion) {
    finaleContent.classList.add("finale__content--reveal-ready");

    const finaleObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            finaleContent.classList.add("is-visible");
            finaleObserver.disconnect();
        }
    }, { threshold: 0.25 });

    finaleObserver.observe(finaleContent);
}