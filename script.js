let isiDipilih = "30ml";
let hargaAwal = 0;

// buka detail produk
function lihatProduk(
    nama,
    deskripsi,
    harga,
    isi,
    ukuran,
    gambar
) {

    hargaAwal =
    parseInt(
        harga.replace(".", "")
    );

    const produk = {
        nama,
        deskripsi,
        harga,
        isi,
        ukuran,
        gambar
    };

    localStorage.setItem(
        "produkDipilih",
        JSON.stringify(produk)
    );

    // isi modal
    document.getElementById(
        "detailNama"
    ).innerText = nama;

    document.getElementById(
        "detailDeskripsi"
    ).innerText = deskripsi;

    document.getElementById(
        "detailGambar"
    ).src = gambar;


    // default = 30ml
    isiDipilih = "30ml";

    updateDetailProduk(30);

    // reset active card
    document.querySelectorAll(
    ".ml-card"
    ).forEach(card => {
        card.classList.remove(
        "active"
        );
    });

    // aktifkan 30ml
    document.querySelectorAll(
    ".ml-card"
    )[0].classList.add(
    "active"
    );

    // tampil modal
    document.getElementById(
        "detailModal"
    ).style.display = "flex";
}


// update harga & ukuran
function updateDetailProduk(ml){

    let harga = hargaAwal;
    let ukuranBotol = "";

    if(ml == 30){

        harga = hargaAwal;

        ukuranBotol =
        "Tinggi 10cm";
    }

    else if(ml == 50){

        harga =
        hargaAwal + 15000;

        ukuranBotol =
        "Tinggi 13cm";
    }

    else if(ml == 100){

        harga =
        hargaAwal + 35000;

        ukuranBotol =
        "Tinggi 18cm";
    }

    document.getElementById(
        "detailHarga"
    ).innerText =
    harga.toLocaleString(
        "id-ID"
    );

    document.getElementById(
        "detailUkuran"
    ).innerText =
    ukuranBotol;

    isiDipilih =
    ml + "ml";
}


// pilih ml
function pilihML(
    element,
    ml
){

    const semuaCard =
    document.querySelectorAll(
        ".ml-card"
    );

    semuaCard.forEach(card => {
        card.classList.remove(
            "active"
        );
    });

    element.classList.add(
        "active"
    );

    updateDetailProduk(ml);
}


// tutup modal
function tutupDetail() {

    const modal =
    document.getElementById(
        "detailModal"
    );

    const modalContent =
    document.querySelector(
        ".modal-content"
    );

    // kasih animasi turun
    modalContent.classList.add(
        "tutup"
    );

    // tunggu animasi selesai
    setTimeout(() => {

        modal.style.display =
        "none";

        // reset biar bisa dibuka lagi
        modalContent.classList.remove(
            "tutup"
        );

    }, 300);
}

// tambah ke keranjang
function tambahKeKeranjang() {

    const produk = JSON.parse(
        localStorage.getItem(
            "produkDipilih"
        )
    );

    produk.isi =
    isiDipilih;

    produk.harga =
    document.getElementById(
    "detailHarga"
    ).innerText;

    produk.ukuran =
    document.getElementById(
    "detailUkuran"
    ).innerText;

    let keranjang =
    JSON.parse(
        localStorage.getItem(
            "keranjang"
        )
    ) || [];

    keranjang.push(produk);

    localStorage.setItem(
        "keranjang",
        JSON.stringify(
            keranjang
        )
    );

    console.log(keranjang);

    alert(
    "Produk berhasil masuk keranjang!"
    );

    localStorage.setItem(
    "notifDibaca",
    "false"
);

updateCartBadge();
}

// klik luar modal = tutup
window.onclick = function(event){

    const modal =
    document.getElementById(
        "detailModal"
    );

    if(event.target == modal){
        tutupDetail();
    }
}

// update badge keranjang
function updateCartBadge() {

    const cartCount =
    document.getElementById(
        "cartCount"
    );

    if(!cartCount) return;

    const keranjang =
    JSON.parse(
        localStorage.getItem(
            "keranjang"
        )
    ) || [];

    const jumlah =
    keranjang.length;

    const notifDibaca =
    localStorage.getItem(
        "notifDibaca"
    );

    if(
        jumlah > 0 &&
        notifDibaca !== "true"
    ){

        cartCount.style.display =
        "flex";

        cartCount.innerText =
        jumlah;
    }

    else {

        cartCount.style.display =
        "none";
    }
}

// hilangkan notif
function hapusNotifKeranjang(){

    localStorage.setItem(
        "notifDibaca",
        "true"
    );
}

document.addEventListener(
"DOMContentLoaded",
function(){

    updateCartBadge();
});