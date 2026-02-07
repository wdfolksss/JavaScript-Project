let input_nama=prompt('Masukan Nama Pengunjung');
let input_kodejenis=prompt('Masukan Kode jenis');
let input_namabarang=prompt('Masukan nama barang');
let input_kodenama=prompt('Masukan Kode nama');
let input_jumlahpembeli=prompt('Masukan jumlah pembeli');
let input_kodekasir=prompt('Masukan kode kasir');

let kode= (input_kodejenis);
if(kode = '1'){
    kode_kasir = 'anastasya'
}else if(kode = '2'){
    kode_kasir = 'tiara'
}else if(kode = '3'){
    kode_kasir = 'bayu'
}

let kode_jenis =(input_kodejenis);
let kode_nama
let nama_barang
if(kode_jenis = 'makanan'){
    kode_nama = '11'
    nama_barang = 'snack'
}else if (kode_nama = '12'){
    nama_barang = 'roti'
}else if (kode_nama = '13'){
    nama_barang = 'mie instant'
}

if(kode_jenis = 'minuman'){
    kode_nama = '21'
    nama_barang = 'freshtea'
}else if (kode_nama = '22'){
    nama_barang = 'cimori'
}else if (kode_nama = '23'){
    nama_barang = 'pocari sweet'
}else if(kode_nama = '24'){
    nama_barang = 'air mineral'
}

if (kode_jenis = 'mandi'){
    kode_nama = '31'
    nama_barang = 'sabun'
}else if (kode_nama = '32'){
    nama_barang = 'sampo'
}else if (kode_nama = '33'){
    nama_barang = 'odol'
}else if(kode_nama = '34'){
    nama_barang = 'sikat gigi'
}


if(kode_jenis = 'dapur'){
    kode_nama = '41'
    nama_barang = 'penyedap rasa'
}else if (kode_nama = '42'){
    nama_barang = 'minyak goreng'
}else if (kode_nama = '43'){
    nama_barang ='kecap'
}else if (kode_nama = '44'){
    nama_barang = 'saos'
}


let harga_barang

if(kode_nama = '11'){
    nama_barang = 'snack'
    harga_barang = 5000
}else if(kode_nama = '12'){
    nama_barang = 'roti'
    harga_barang = 12000
}else if(kode_nama = '13'){
    nama_barang = 'mie instan'
    harga_barang ='3500'
}else if(kode_nama = '21'){
    nama_barang ='freshtea'
    harga_barang = 7000
}else if(kode_nama = '22'){
    nama_barang = 'cimori'
    harga_barang = 9000
}else if(kode_nama = '23'){
    nama_barang = 'pocari sweet'
    harga_barang = 8500
}else if(kode_nama = '24'){
    nama_barang = 'air mineral'
    harga_barang = 5000
}else if(kode_nama = '31'){
    nama_barang = 'sabun'
    harga_barang = 21000
}else if(kode_nama = '32'){
    nama_barang = 'sampo'
    harga_barang = 25000
}else if(kode_nama = '33'){
    nama_barang = 'odol'
    harga_barang = 12000
}else if(kode_nama = '34'){
    nama_barang = 'sikat gigi'
    harga_barang = 15500
}else if(kode_nama = '41'){
    nama_barang = 'penyedap rasa'
    harga_barang = 4500
}else if(kode_nama = '42'){
    nama_barang = 'minyak goreng'
    harga_barang = 45000
}else if(kode_nama = '43'){
    nama_barang = 'kecap'
    harga_barang = 13000
}else if(kode_nama = '44'){
    nama_barang = 'saos'
    harga_barang = 11000
}else{
    nama_barang = 'kode barang tidak terdaftar'
}

var jumlah = input_jumlahpembeli;
var total_harga = harga_barang * input_jumlahpembeli;

var diskon 
if(total_harga >=50000){
    diskon =(10)
}else{
    diskon = (0)
}

var jumlah_diskon = total_harga * diskon
var harga_akhir = total_harga - jumlah_diskon  

console.log('Nama pengunjung : '  + input_nama);
console.log('kode_kasir      : '  + input_kodekasir);
console.log('kode_jenis      : '  + input_kodejenis);
console.log('kode_nama       : '  + input_kodenama);
console.log('nama_barang     : '  + input_namabarang);
console.log('jumlah_pembeli  : '  + input_jumlahpembeli);
console.log('harga_barang    : '  + harga_barang);
console.log('diskon          : '  + diskon);
console.log('total_harga     : '  + total_harga);
console.log('harga_akhir     : '  + harga_akhir);



