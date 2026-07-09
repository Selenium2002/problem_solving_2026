# problem_solving_2026
***HTML

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resistor Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h2>4-Band Resistor Calculator</h2>

    <label>First Band</label>
    <select id="firstBand"></select>

    <label>Second Band</label>
    <select id="secondBand"></select>

    <label>Multiplier</label>
    <select id="multiplier"></select>

    <label>Tolerance</label>
    <select id="tolerance"></select>

    <button onclick="calculateResistor()">Calculate</button>

    <div class="result">
        <h3>Result</h3>
        <p id="resistance"></p>
        <p id="upper"></p>
        <p id="lower"></p>
    </div>
</div>

<script src="script.js"></script>
</body>
</html>

*** CSS

body {
    font-family: Arial, sans-serif;
    background: #f4f4f4;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.container {
    background: white;
    padding: 25px;
    border-radius: 10px;
    width: 350px;
    box-shadow: 0 0 10px rgba(0,0,0,.2);
}

h2 {
    text-align: center;
}

label {
    display: block;
    margin-top: 15px;
}

select, button {
    width: 100%;
    padding: 10px;
    margin-top: 5px;
    font-size: 16px;
}

button {
    margin-top: 20px;
    background: #007BFF;
    color: white;
    border: none;
    cursor: pointer;
    border-radius: 5px;
}

button:hover {
    background: #0056b3;
}

.result {
    margin-top: 20px;
    background: #eee;
    padding: 15px;
    border-radius: 5px;
}

.result p {
    margin: 8px 0;
    font-weight: bold;
}


*** Java Script

const digitColors = {
    Black: 0,
    Brown: 1,
    Red: 2,
    Orange: 3,
    Yellow: 4,
    Green: 5,
    Blue: 6,
    Violet: 7,
    Gray: 8,
    White: 9
};

const multipliers = {
    Silver: 0.01,
    Gold: 0.1,
    Black: 1,
    Brown: 10,
    Red: 100,
    Orange: 1000,
    Yellow: 10000,
    Green: 100000,
    Blue: 1000000,
    Violet: 10000000
};

const tolerances = {
    Brown: 1,
    Red: 2,
    Green: 0.5,
    Blue: 0.25,
    Violet: 0.1,
    Gray: 0.05,
    Gold: 5,
    Silver: 10
};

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

function formatResistance(value) {
    if (value >= 1000000)
        return (value / 1000000) + " MΩ";
    else if (value >= 1000)
        return (value / 1000) + " kΩ";
    else
        return value + " Ω";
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
