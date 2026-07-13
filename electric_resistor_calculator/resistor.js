const digitColors = { Black: 0, Brown: 1, Red: 2, Orange: 3, Yellow: 4, Green: 5, Blue: 6, Violet: 7, Gray: 8, White: 9 };

const multipliers = { Silver: 0.01, Gold: 0.1, Black: 1, Brown: 10, Red: 100, Orange: 1000, Yellow: 10000, Green: 100000, Blue: 1000000, Violet: 10000000, White: 1000000000, grey: 100000000 };

const tolerances = { Brown: 1, Red: 2, Green: 0.5, Blue: 0.25, Violet: 0.1, Gray: 0.05, Gold: 5, Silver: 10 };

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
loadOptions("multiplier", multipliers);
loadOptions("tolerance", tolerances);

function formatResistance(value) { if (value >= 1000000000) return (value / 1000000000) + " GΩ";
    else if (value >= 1000000) return (value / 1000000) + " MΩ";
    else if (value >= 1000) return (value / 1000) + " kΩ";
    else return value + " Ω";
}

function calculateResistor() {

    const first = digitColors[document.getElementById("firstBand").value];
    const second = digitColors[document.getElementById("secondBand").value];
    const multiplier = multipliers[document.getElementById("multiplier").value];
    const tolerance = tolerances[document.getElementById("tolerance").value];

    const resistance = (first * 10 + second) * multiplier;

    const upper = resistance + resistance * tolerance / 100;
    const lower = resistance - resistance * tolerance / 100;

    document.getElementById("resistance").innerHTML =
        "<strong>Resistance:</strong> " + formatResistance(resistance);

    document.getElementById("upper").innerHTML =
        "<strong>Upper Value:</strong> " + formatResistance(upper);

    document.getElementById("lower").innerHTML =
        "<strong>Lower Value:</strong> " + formatResistance(lower);
}