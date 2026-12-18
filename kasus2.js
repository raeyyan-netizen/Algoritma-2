const prompt = require("prompt-sync")();
let masuk = Number(prompt("Jam masuk:"));
let keluar = Number(prompt("Jam keluar:"));

let lama = keluar - masuk;
if (lama <= 0) {
    lama += 12;
}

let biaya = 2000;

if (lama > 2) {
    biaya += (lama - 2) * 500;
}

console.log("Lama parkir: " + lama + " jam");
console.log("Biaya = " + biaya);
