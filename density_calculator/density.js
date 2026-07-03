const massFileld = document.querySelector("#massField");
const volumeFileld = document.querySelector("#volumeField");
const calculation = document.querySelector("#result");



massFileld.addEventListener('input', (e) => {

});

switch (massFileld.value || volumeFileld.value){
    case "":
        console.log("Not empty");
        break;
    case "0":
        console.log("Non-zero");
        break;
    case (massFileld.value < 0 || volumeFileld.value < 0):
        console.log("Not negative");
        break;
    case (massFileld.value > 1000000 || volumeFileld.value > 1000000):
        console.log("Not more than 1 million");
        break;
        default:
            console.log(massFileld.value || volumeFileld.value);  
}
// Not empty
// Non-zero
// Not negative
// Not more than 1 million
// Numeric only
// Decimal values accepted
