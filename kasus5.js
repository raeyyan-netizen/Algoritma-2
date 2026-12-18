const prompt = require("prompt-sync")();
let golongan = Number(prompt("Golongan listrik:"));
let pemakaian = Number(prompt("Pemakaian kWh:"));
let tarif;

if (golongan == 1) {
    tarif = 1000;
} else if (golongan == 2) {
    tarif = 2000;
} else {
    console.log("Golongan tidak valid");
}
if (golongan == 1 || golongan == 2) {
    let kwh = Math.max(pemakaian, 100);
    let bayar = kwh * tarif;

    if (pemakaian >= 1000) {
        bayar += bayar * 10 / 100;
    }

    console.log("Total bayar: Rp" + bayar);
}