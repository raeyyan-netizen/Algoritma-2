const prompt = require("prompt-sync")();
let peserta = Number(prompt("Jumlah peserta:"));

let minibus = Math.ceil(peserta / 7);

console.log("Jumlah Minibus: " + minibus);
