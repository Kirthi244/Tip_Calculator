const billInput = document.getElementById("bill");
const serviceInput = document.getElementById("service");
const peopleInput = document.getElementById("people");

const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

const tipEl = document.getElementById("tip");
const totalEl = document.getElementById("total");
const perPersonEl = document.getElementById("perPerson");
const messageEl = document.getElementById("message");

[billInput, serviceInput, peopleInput].forEach(el =>
    el.addEventListener("input", handleCalculation)
);

function handleCalculation() {
    const bill = parseFloat(billInput.value);
    const service = parseFloat(serviceInput.value);
    const people = parseInt(peopleInput.value);

    if (isNaN(bill) || bill <= 0) {
        showError("Enter bill amount");
        hideResult();
        return;
    }

    if (isNaN(service)) {
        showError("Select service quality");
        hideResult();
        return;
    }

    if (isNaN(people) || people < 1) {
        showError("Number of people must be at least 1");
        hideResult();
        return;
    }

    clearError();
    calculateAndDisplay(bill, service, people);
}

function calculateAndDisplay(bill, service, people) {
    const tip = bill * service;
    const total = bill + tip;
    const perPerson = total / people;

    tipEl.textContent = tip.toFixed(2);
    totalEl.textContent = total.toFixed(2);
    perPersonEl.textContent = perPerson.toFixed(2);

    messageEl.textContent =
        people === 1
            ? "Thanks! This is your final bill amount."
            : `Split equally among ${people} people. Enjoy your meal! 
                            VISIT AGAIN `;

    resultEl.style.display = "block";
}

function showError(msg) {
    errorEl.textContent = msg;
}

function clearError() {
    errorEl.textContent = "";
}

function hideResult() {
    resultEl.style.display = "none";
}
