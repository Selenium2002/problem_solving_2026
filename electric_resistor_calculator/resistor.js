
const digitColors = { Black: 0, Brown: 1, Red: 2, Orange: 3, Yellow: 4, Green: 5, Blue: 6, Violet: 7, Gray: 8, White: 9 };

const multipliers = { Silver: 0.01, Gold: 0.1, Black: 1, Brown: 10, Red: 100, Orange: 1000, Yellow: 10000, Green: 100000, Blue: 1000000, Violet: 10000000, White: 1000000000, grey: 100000000 };

const tolerances = { Brown: 1, Red: 2, Green: 0.5, Blue: 0.25, Violet: 0.1, Gray: 0.05, Gold: 5, Silver: 10 };

const temperatures = { Black: 250, Brown: 100, Red: 50, Orange: 15, Yellow: 25, Green: 20, Blue: 10, Violet: 5, Gray: 1 }


const thirdField = document.getElementById("thirdField");
const multiplierField = document.getElementById("multiplierField");
const toleranceField = document.getElementById("toleranceField");
const temperatureField = document.getElementById("temperatureField");
const numberOfBands = document.querySelector("#numberOfBands");




// Coefficient Color

function loadOptions(selectId, colorsObject) {
    const select = document.getElementById(selectId);

    for (const color in colorsObject) {
        const option = document.createElement("option");

        option.value = color;
        option.textContent = color;
        option.style.backgroundColor = color.toLowerCase();

        option.style.color = ["black", "brown", "blue", "violet"]
            .includes(color.toLowerCase())
            ? "white"
            : "black";

        select.appendChild(option);
    }
}

loadOptions("firstBand", digitColors);
loadOptions("secondBand", digitColors);
loadOptions("thirdBand", digitColors);
loadOptions("multiplier", multipliers);
loadOptions("tolerance", tolerances);
loadOptions("temperature", temperatures);

function formatResistance(value, temper) {
    if (value >= 1000000000) return (value / 1000000000) + " GΩ";
    else if (value >= 1000000) return (value / 1000000) + " MΩ";
    else if (value >= 1000) return (value / 1000) + " kΩ";
    else return value + " Ω";
}

function updateBandFields() {
    // Hide everything first
    thirdField.style.display = "none";
    toleranceField.style.display = "none";
    temperatureField.style.display = "none";
    document.getElementById('temp').style.display = "none";

    switch (numberOfBands.value) {
        case "3band":
            // Only first, second and multiplier
            break;

        case "4band":
            toleranceField.style.display = "block";
            break;

        case "5band":
            thirdField.style.display = "block";
            toleranceField.style.display = "block";
            break;

        case "6band":
            thirdField.style.display = "block";
            toleranceField.style.display = "block";
            temperatureField.style.display = "block";
            break;
    }
}

// Run when the page loads
updateBandFields();

// Run whenever the selection changes
numberOfBands.addEventListener("change", updateBandFields);

function calculateResistor() {

    const first = digitColors[document.getElementById("firstBand").value];
    const second = digitColors[document.getElementById("secondBand").value];
    const third = digitColors[document.getElementById("thirdBand").value];
    const multiplier = multipliers[document.getElementById("multiplier").value];
    const tolerance = tolerances[document.getElementById("tolerance").value];
    const temperature = temperatures[document.getElementById("temperature").value];


    let resistance;

    if (numberOfBands.value === "3band" || numberOfBands.value === "4band") {
        resistance = (first * 10 + second) * multiplier;
    } else {
        resistance = (first * 100 + second * 10 + third) * multiplier;
    }


    const upper = resistance + resistance * tolerance / 100;
    const lower = resistance - resistance * tolerance / 100;


    document.getElementById("resistance").innerHTML =
        "<strong>Resistance:</strong> " + formatResistance(resistance);

    document.getElementById("upper").innerHTML =
        "<strong>Upper Value:</strong> " + formatResistance(upper);

    document.getElementById("lower").innerHTML =
        "<strong>Lower Value:</strong> " + formatResistance(lower);

    if (numberOfBands.value === "6band") {
        document.getElementById('temp').style.display = "block";
        "<strong>Temperature Value:</strong> " + formatResistance(temperature);
    }

}