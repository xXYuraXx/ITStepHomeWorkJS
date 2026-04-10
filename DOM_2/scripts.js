const mainListId = "mainList";
let mainList = document.getElementById(mainListId);

const btnAddFishId = "btnAddFish";
let btnAddFishObj = document.getElementById(btnAddFishId);
const btnAddAppleId = "btnAddApple";
let btnAddAppleObj = document.getElementById(btnAddAppleId);
const btnAddEggsId = "btnAddEggs";
let btnAddEggsObj = document.getElementById(btnAddEggsId);

const defSrc = "./img/";

function addOption(name, imgSrc) {
    mainList.innerHTML +=
    `
    <div class="list-item">
            <img src="${imgSrc}" alt="${name}">
            <p>${name}</p>
        </div>
    `
}

function addFish() {
    addOption("Fish", defSrc + "fish.png")
}
function addApple() {
    addOption("Apple", defSrc + "apple.png")
}
function addEggs() {
    addOption("Eggs", defSrc + "eggs.png")
}

function setupAddFunctions() {
    btnAddFishObj.onclick = addFish;
    btnAddAppleObj.onclick = addApple;
    btnAddEggsObj.onclick = addEggs;
}

setupAddFunctions();