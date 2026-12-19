<?php
function isInputSah($berat, $tinggi) {
    return $berat > 0 && $tinggi > 0.5 && $tinggi < 2.5;
}

function hitungBMI($berat, $tinggi) {
    return $berat / ($tinggi * $tinggi);
}

function kategoriBMI($bmi) {
    if ($bmi < 18.5) return "Kurang berat badan";
    if ($bmi < 25) return "Normal";
    if ($bmi < 30) return "Lebih berat badan";
    return "Obes";
}

function analisisKesihatan($kategori) {
    return "Kategori dalam latihan ini: " . $kategori;
}

$berat = 70;       // kilograms
$tinggi = 1.70;    // metres
if (isInputSah($berat, $tinggi)) {
    $bmi = hitungBMI($berat, $tinggi);
    $kategori = kategoriBMI($bmi);
    echo number_format($bmi, 1) . "<br>";
    echo analisisKesihatan($kategori);
} else {
    echo "Semak berat (kg) dan tinggi (m).";
}
