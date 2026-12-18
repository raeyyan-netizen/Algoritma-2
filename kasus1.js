const prompt = require("prompt-sync")();
let masuk = Number(prompt("Jam masuk:"));
let keluar = Number(prompt("Jam keluar:"));

let lama = keluar - masuk;

if (lama <= 0) {
    lama += 12;
}

console.log("Lama bekerja " + lama + " jam");
