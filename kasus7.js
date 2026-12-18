const prompt = require("prompt-sync")();
let jumlah = Number(prompt("Jumlah karyawan:"));
let totalGaji = 0;
for (let i = 1; i <= jumlah; i++) {
    let jam = Number(prompt("Jam kerja karyawan " + i + ":"));

    let gaji;

    if (jam > 7) {
        gaji = (7 * 10000) + ((jam - 7) * 15000);
    } else {
        gaji = jam * 10000;
    }
    console.log("Total Gaji: " + gaji);

    totalGaji += gaji;
}
console.log("Total Gaji Karyawan: " + totalGaji);