var KlikTombol = document.getElementById("KlikTombol");
var KlikCounter = document.getElementById("KlikCounter");

var jumlahKlik = 0;

KlikTombol.addEventListener("click", function (){
    jumlahKlik++;
    KlikCounter.textContent = jumlahKlik;
})