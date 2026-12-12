const urunler = [
    {
        id: 1,
        kategori: "ceket",
        ad: "Alaz Yeşil Ceket",
        fiyat: 9500,
        resim: "img/ceket1.jpg",
        aciklama: "El yapımı işçiliğiyle göz alıcı renkleriyle özenle dikilmiş gözde ceketlerimizden."

    },

    {
        id: 2,
        kategori: "ceket",
        ad: "Deri Ceket",
        fiyat: 15000,
        resim: "img/ceket2.jpg",
        aciklama: "Özene bözene derileri birleştirerek ürettiğimiz deri ceket."        
    },

    {
        id: 3,
        kategori: "ceket",
        ad: "Blazer Ceket",
        fiyat: 10000,
        resim: "img/ceket3.jpg",
        aciklama: "Kumaşlarıyla ilgi çekici özelliğiyle sanatsal tarzda dikilmiş ürünümüz."        
    },

    {
        id: 4,
        kategori: "pantolon",
        ad: "Lacivert Kot Pantolon",
        fiyat: 6000,
        resim: "img/pantolon1.jpg",
        aciklama: "Asyanın derin vadilerinden getirdiğimiz pamuklarımızla el işçiliğiyle dikilmiş pantolonumuz."        
    },

    {
        id: 5,
        kategori: "pantolon",
        ad: "Lacivert Kumaş Pantolon",
        fiyat: 9000,
        resim: "img/pantolon2.jpg",
        aciklama: "Japonyadan gelen ilkel özellikleriyle gelen kumaşlarımızla makineler aracılığıyla ürettiğimiz pantolonumuz."        
    },

    {
        id: 6,
        kategori: "pantolon",
        ad: "Mavi Kot Pantolon",
        fiyat: 5000,
        resim: "img/pantolon3.jpg",
        aciklama: "Mahallenin kekosuna özel üretilmiş 50 kr maliyetli pantolon."        
    },

]


const detayBaslik = document.querySelector("#urun-baslik");

if (detayBaslik) {
    const urlParametreleri = new URLSearchParams(window.location.search);
    const secilenId = Number(urlParametreleri.get("id")) || 1;
    const urun = urunler.find(item => item.id === secilenId);

    if (urun) {
        document.querySelector("#urun-resmi").src = urun.resim;
        document.querySelector("#urun-resmi").alt = urun.ad;
        detayBaslik.textContent = urun.ad;
        document.querySelector(".detay-aciklama").textContent = urun.aciklama;
        document.querySelector("#urun-fiyat").textContent = urun.fiyat.toLocaleString("tr-TR") + " ₺";
    }
}