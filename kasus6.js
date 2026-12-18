const prompt = require("prompt-sync")();
let bulan = Number(prompt("Bulan saat ini (1-12):"));
let n = Number(prompt("Berapa bulan ke depan:"));

let pernikahan = (bulan - 1 + n) % 12 + 1;

console.log("Bulan Pernikahan: " + pernikahan);
