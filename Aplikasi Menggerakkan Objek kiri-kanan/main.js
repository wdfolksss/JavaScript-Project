document.addEventListener('DOMContentLoaded', function () {
    const gambar = document.getElementById('gambar');
    const tombolKiri = document.getElementById('kiri');
    const tombolKanan = document.getElementById('kanan');

    const step = 10; // jarak pergerakkan gambar dalam pixel

    tombolKiri.addEventListener('click', function () {
        const currentLeft = parseInt(getComputedStyle(gambar).left, 10);
        gambar.style.left = (currentLeft - step) + 'px';
    });

    tombolKanan.addEventListener('click', function () {
        const currentLeft = parseInt(getComputedStyle(gambar).left, 10);
        gambar.style.left = (currentLeft + step) + 'px';
    });
});


