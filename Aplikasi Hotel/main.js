let input_nama =prompt('Masukan Nama anda:');
let input_kode_kasir=prompt('Masukan Kode Kasir:');
let input_kode_kamar=prompt('Masukan Kode Kamar:');
let input_lamainap=prompt('Masukan Lamainap:');


let kode=(input_kode_kasir);
if (kode = "01") {
    nama_Kasir = "warda";
} else if (kode = "02") {
    nama_Kasir = "syifa";
} else if (kode = "03") {
    nama_Kasir = "airin";
} else {
    nama_Kasir = "Kode Kasir Tidak Terdaftar";
}

let kode_kamar=(input_kode_kamar);
let harga_kamar
if (kode_kamar = "01"){
    nama_kamar = "Melati";
    harga_kamar = 650000;
}else if (kode_kamar = "MW12") {
    nama_kamar = "Mawar";
    harga_kamar = 625000;
} else if (kode_kamar = "AG13") {
    nama_kamar = "Anggrek";
    harga_kamar = 600000;
} else if (kode_kamar = "DL21") {
    nama_kamar = "DAHLIA";
    harga_kamar = 575000;
} else if (kode_kamar = "RS22") {
    nama_kamar = "Rose";
    harga_kamar = 550000;
} else {
    nama_kamar = "Kode Kamar tidak terdaftar";
}

var jumlah=input_lamainap;
var total_harga = harga_kamar * input_lamainap;
if(total_harga>2000000) {
    diskon = (5/100)
} else if (total_harga > 1500000){
    diskon = (2/100)
}else{
    diskon = 0
}
var jumlah_diskon=total_harga*diskon
var harga_akhir=total_harga - jumlah_diskon

console.log('nama tamu hotel : ' + input_nama);
console.log('nama_kasir      : ' + nama_Kasir);
console.log('kode kasir      : ' + input_kode_kasir);
console.log('kode kamar      : ' + kode_kamar);
console.log('harga kamar     : ' + harga_kamar);
console.log('total harga     : ' + total_harga);
console.log('Jumlah Diskon   : ' + jumlah_diskon);
console.log('harga akhir     : ' + harga_akhir);
