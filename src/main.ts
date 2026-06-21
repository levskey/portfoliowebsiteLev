const viewModeBtn = document.querySelector<HTMLElement>(".ViewMode");

viewModeBtn?.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    if (viewModeBtn) {
        viewModeBtn.innerText = isLight ? "Donkere modus" : "Light mode";
    }
});

let Opened = false;

const infoMore1 = document.querySelector<HTMLElement>(".infoMore1");

let normalCardHeight =
    document.querySelector<HTMLElement>(".HeroCard1")?.offsetHeight + "px";

infoMore1?.addEventListener("click", () => {
    const card = document.querySelector<HTMLElement>(".HeroCard1");

    if (!card) return;

    card.classList.toggle("active");

    Opened = !Opened;

    if (Opened) {
        card.style.height = "150px";
        if (infoMore1) infoMore1.innerText = "Vouw terug";
    } else {
        card.style.height = normalCardHeight;
        if (infoMore1) infoMore1.innerText = "Zie LinkedIn";
    }
});

let Opened2 = false;

const infoMore2 = document.querySelector<HTMLElement>(".infoMore2");

let normalCardHeight2 =
    document.querySelector<HTMLElement>(".HeroCard4")?.offsetHeight + "px";

infoMore2?.addEventListener("click", () => {
    const card = document.querySelector<HTMLElement>(".HeroCard4");

    if (!card) return;

    card.classList.toggle("active");

    Opened2 = !Opened2;

    if (Opened2) {
        card.style.height = "235px";
        if (infoMore2) infoMore2.innerText = "Minder info";
    } else {
        card.style.height = normalCardHeight2;
        if (infoMore2) infoMore2.innerText = "Meer info";
    }
});


