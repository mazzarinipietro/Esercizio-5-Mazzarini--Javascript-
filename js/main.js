//Variables with inner html id
let innerUserInput = document.getElementById("innerUserInput");
let innerNumberOfDividers = document.getElementById("innerNumberOfDividers");
let innerDividers = document.getElementById("innerDividers");
let resultsDiv = document.getElementById("resultsDiv");
let innerMessage = document.getElementById("innerMessage");
let innerButton = document.getElementById("innerButton");

//Variables with int value
let dividers = [];
let numberOfDividers = 0;
let userInputValue;

//Variables with String value
let notTolleratedMessage = "Il valore inserito non e tollerato! ... Riprova";
let noDividersMessage = "Il valore inserito non ha divisori!";
let primaryNumberMessage = "Il numero inserito e primo";

function clear(firstObjectToClear, secondObjectToClear) {
    firstObjectToClear.innerHTML = null;
    secondObjectToClear.innerHTML = null;
}

function findDividers() {
    userInputValue = Number(innerUserInput.value.trim());
    numberOfDividers = 0;
    dividers = [];
    resultsDiv.classList.remove("notTollerated", "primaryNumber", "noDividers", "textAppear");

    if (innerUserInput.value.trim() === "" || isNaN(userInputValue)) {
        clear(innerNumberOfDividers, innerDividers);
        dividers = [];
        resultsDiv.classList.add("notTollerated");
        innerMessage.classList.add("textAppear");
        innerMessage.innerHTML = notTolleratedMessage;
        return;
    }

    if (userInputValue === 0) {
        clear(innerNumberOfDividers, innerDividers);
        resultsDiv.classList.add("noDividers");
        innerMessage.classList.add("textAppear");
        innerMessage.innerHTML = noDividersMessage;
        return;
    }

    for (let i = userInputValue; i >= 0; i--) {
        if (userInputValue % i == 0) {
            numberOfDividers += 1;
            dividers.push(i);
        }
    }

    innerNumberOfDividers.innerHTML = "I divisori sono: " + numberOfDividers;
    innerDividers.innerHTML = dividers;

    if (numberOfDividers == 2) {
        resultsDiv.classList.add("primaryNumber");
        innerMessage.innerHTML = primaryNumberMessage;
    }
}

innerButton.addEventListener("click", findDividers);