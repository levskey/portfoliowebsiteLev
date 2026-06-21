"use strict";
var _a, _b;
const viewModeBtn = document.querySelector(".ViewMode");
viewModeBtn === null || viewModeBtn === void 0 ? void 0 : viewModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    if (viewModeBtn) {
        viewModeBtn.innerText = isLight ? "Donkere modus" : "Light mode";
    }
});
let Opened = false;
const infoMore1 = document.querySelector(".infoMore1");
let normalCardHeight = ((_a = document.querySelector(".HeroCard1")) === null || _a === void 0 ? void 0 : _a.offsetHeight) + "px";
infoMore1 === null || infoMore1 === void 0 ? void 0 : infoMore1.addEventListener("click", () => {
    const card = document.querySelector(".HeroCard1");
    if (!card)
        return;
    card.classList.toggle("active");
    Opened = !Opened;
    if (Opened) {
        card.style.height = "150px";
        if (infoMore1)
            infoMore1.innerText = "Vouw terug";
    }
    else {
        card.style.height = normalCardHeight;
        if (infoMore1)
            infoMore1.innerText = "Zie LinkedIn";
    }
});
let Opened2 = false;
const infoMore2 = document.querySelector(".infoMore2");
let normalCardHeight2 = ((_b = document.querySelector(".HeroCard4")) === null || _b === void 0 ? void 0 : _b.offsetHeight) + "px";
infoMore2 === null || infoMore2 === void 0 ? void 0 : infoMore2.addEventListener("click", () => {
    const card = document.querySelector(".HeroCard4");
    if (!card)
        return;
    card.classList.toggle("active");
    Opened2 = !Opened2;
    if (Opened2) {
        card.style.height = "235px";
        if (infoMore2)
            infoMore2.innerText = "Minder info";
    }
    else {
        card.style.height = normalCardHeight2;
        if (infoMore2)
            infoMore2.innerText = "Meer info";
    }
});
