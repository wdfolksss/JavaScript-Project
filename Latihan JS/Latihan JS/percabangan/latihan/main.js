let input_text=prompt('Masukan Nama:');
let kode_barang=prompt('Masukan Kode Barang:');
let jumlah_barang=prompt('Masukan Jumlah Barang:');

let jumlah_total=(kode_barang)*(jumlah_barang);
let grade
if(kode_barang>=KD01){
    grade='Keyboard Gaming';
}else if(kode_barang>=KD02){
    grade='Casing Dazumba';
}else if(kode_barang>=KD03){
    grade='VGA RTX';
}else if(kode_barang>=KD04){
    grade='Flassdisk';
}else{
    grade='Tidak Ada Nama Barang';
}
console.log('=====TOKO=====');