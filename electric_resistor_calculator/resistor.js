const firstBandColor = document.querySelector("#firstBandColor");
const secondBandColor = document.querySelector("#secondBandColor");
const multiplier = document.querySelector("#multiplier");
const first_colors = document.querySelector("#first_colors");
const calcBtn = document.querySelector("#clacBtn");
const resistorValue = document.querySelector("#resistorValue");
const upperResistorValue = document.querySelector("#upperResVal");
const lowerResistorValue = document.querySelector("#lowerResVal");
const bgColors = document.querySelectorAll("option");

for (let bgcolor of bgColors ){
    bgcolor.style.backgroundColor = bgcolor.value;
    if (bgcolor.value =="black"){
        bgcolor.style.color = "white";
    }
}

   

 







