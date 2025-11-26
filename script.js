// Update Biodata di index.html
function updateBio() {
    document.getElementById("namaDisplay").innerText =
        document.getElementById("nama").value;

    document.getElementById("nimDisplay").innerText =
        document.getElementById("nim").value;

    document.getElementById("jkDisplay").innerText =
        document.getElementById("jk").value;

    document.getElementById("prodiDisplay").innerText =
        document.getElementById("prodi").value;
}


// Hitung Nilai di grade.html
function hitungNilai() {
    let t = parseFloat(document.getElementById("tugas").value) * 0.20;
    let k = parseFloat(document.getElementById("kuis").value) * 0.15;
    let u1 = parseFloat(document.getElementById("uts").value) * 0.25;
    let u2 = parseFloat(document.getElementById("uas").value) * 0.35;
    let ab = parseFloat(document.getElementById("absen").value) * 0.05;

    let total = t + k + u1 + u2 + ab;

    document.getElementById("nilaiAkhir").innerText = total.toFixed(2);

    // Tentukan Grade
    let grade = "";
    if (total > 81) grade = "A";
    else if (total > 70) grade = "B";
    else if (total > 60) grade = "C";
    else grade = "D";

    document.getElementById("grade").innerText = grade;
}