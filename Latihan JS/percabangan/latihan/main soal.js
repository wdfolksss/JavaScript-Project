let nama_pembeli=prompt('Masukan Nama Pembeli:');
let kode_barang=prompt('Masukan Kode Barang:');
let jumlah_beli=prompt('Masukan Jumlah Beli:');

let nama_barang
let harga_barang
if(kode_barang=='KD01'){
    nama_barang='Keyboard Gaming'
    harga_barang =250000
}else if(kode_barang=='KD02'){
    nama_barang='Casing Dazumba'
    harga_barang=450000
}else if(kode_barang=='KD03'){
    nama_barang='VGA RTX'
    harga_barang=5750000
}else if(kode_barang=='KD04'){
    nama_barang='FlashDisk'
    harga_barang=1500000
}else{
    nama_barang='Barang Tidak Tersedia';
}

let total_beli= harga_barang * jumlah_beli
let diskon
if(total_beli>=5000000){
    diskon = 0.1
}else {
    diskon = 0.05
}
total_beli_diskon = total_beli * diskon
jumlah_bayar = total_beli - total_beli_diskon

console.log('=====TOKO=====');
console.log('Nama Pembeli  : ' + nama_pembeli);
console.log('Kode Barang   : ' + kode_barang + nama_barang );
console.log('Jumlah Beli   : ' + jumlah_beli);
console.log('Harga Barang   : ' + harga_barang);
console.log('Total Beli  : ' + total_beli);
console.log('Total Diskon  : ' + total_beli_diskon);
console.log('Total pembayaran    : ' + jumlah_bayar);


