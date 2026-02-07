const hargaProduk = {
    laptop: 10000000,
    handphone: 5000000,
    keyboard: 500000,
    mouse: 200000
};
const gambarProduk = {
    laptop: 'img/pacar.jpeg',
    handphone: 'img/pacar.jpeg',
    keyboard: 'img/pacar.jpeg',
    mouse: 'img/pacar.jpeg' 
};

const selectProduk = document.getElementById('produk');
const hargaInput = document.getElementById('harga');
const inputHarga = document.getElementById('totalharga');
const inputUnit = document.getElementById('unit');
const inputDiskon = document.getElementById('diskon');
const inputPajak = document.getElementById('pajak');
const inputBayar = document.getElementById('bayar');
const inputKembalian = document.getElementById('kembalian');
const selectButton = document.getElementById('button');
const gambarElement = document.getElementById('gambarProduk');

let hargaSatuan = 0;

function updateHarga() {
    const jumlah = parseInt(inputUnit.value) || 0;
    const diskon = parseFloat(inputDiskon.value) || 0;
    const pajak = parseFloat(inputPajak.value) || 0;

    let total = hargaSatuan * jumlah;
    let potongan = total * (diskon / 100);
    let subtotal = total - potongan;
    let nilaiPajak = subtotal * (pajak / 100);
    let totalAkhir = subtotal + nilaiPajak;

    inputHarga.value = totalAkhir.toLocaleString('id-ID');
    updateKembalian();
}

function submitPembayaran() {
    const total = parseInt(inputHarga.value.replace(/\./g, '')) || 0;
    const bayar = parseInt(inputBayar.value) || 0;

    if (bayar < total) {
        alert("Uang tidak cukup untuk melakukan pembayaran!");
    } else {
        alert("Pembayaran berhasil, terima kasih!");
        window.location.reload();
    }
}

function updateKembalian() {
    const bayar = parseInt(inputBayar.value) || 0;
    const total = parseInt(inputHarga.value.replace(/\./g, '')) || 0;
    let kembalian = bayar - total;
    if (kembalian > 0) {
        inputKembalian.value = kembalian.toLocaleString('id-ID');
        inputKembalian.classList.add('text-success');
        inputKembalian.classList.remove('text-danger');
    } else {
        inputKembalian.value = 0;
        inputKembalian.classList.add('text-danger');
    }
}

selectProduk.addEventListener('change', function () {
    const selected = this.value;
    hargaSatuan = hargaProduk[selected] || 0;
    hargaInput.value = hargaSatuan.toLocaleString('id-ID');
    inputUnit.value = 1;
    updateHarga();

    if (gambarProduk[selected]) {
        gambarElement.src = gambarProduk[selected];
        gambarElement.style.display = 'block';
    }else {
        gambarElement.style.display = 'none';
    }
});

inputUnit.addEventListener('input', updateHarga);
inputDiskon.addEventListener('input', updateHarga);
inputPajak.addEventListener('input', updateHarga);
inputBayar.addEventListener('input', updateKembalian);
selectButton.addEventListener('click', submitPembayaran);