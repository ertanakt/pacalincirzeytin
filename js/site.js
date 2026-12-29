// SİPARİŞ NUMARASI: siparişler bu numaraya gelir. Başında 90 olacak şekilde, boşluksuz yazın.
const WHATSAPP_NUMARASI = "905058731897";

const bul = id => document.getElementById(id);

// Sipariş mesajı
const yag = bul("yag"), inc = bul("inc");
const miktar = alan => Math.min(999, Math.max(0, Math.floor(Number(alan.value) || 0)));

function mesajiYaz() {
  const satirlar = [];
  if (miktar(yag)) satirlar.push(`• Zeytinyağı: ${miktar(yag)} litre`);
  if (miktar(inc)) satirlar.push(`• İncir: ${miktar(inc)} kg`);
  const mesaj = satirlar.length
    ? `Merhaba, sipariş vermek istiyorum:\n${satirlar.join("\n")}\nFiyat ve teslimat bilgisi alabilir miyim?`
    : "Merhaba, ürünleriniz hakkında bilgi almak istiyorum.";
  bul("mesaj").textContent = mesaj;
  bul("gonder").href = `https://wa.me/${WHATSAPP_NUMARASI.replace(/\D/g, "")}?text=${encodeURIComponent(mesaj)}`;
}

bul("form").addEventListener("click", e => {
  const dugme = e.target.closest("[data-hedef]");
  if (!dugme) return;
  const alan = bul(dugme.dataset.hedef);
  alan.value = Math.min(999, Math.max(0, miktar(alan) + Number(dugme.dataset.adim)));
  mesajiYaz();
});
bul("form").addEventListener("input", mesajiYaz);
bul("form").addEventListener("change", e => { e.target.value = miktar(e.target); mesajiYaz(); });
bul("form").addEventListener("submit", e => e.preventDefault());
mesajiYaz();

// Videoya basınca YouTube oynatıcısı sayfanın içinde açılır, YouTube'a gidilmez.
// Sayfa çift tıklanarak (file://) açıldıysa YouTube oynatmaya izin vermez (Hata 153); o zaman yalnızca not gösterilir.
bul("film").addEventListener("click", e => {
  if (!location.protocol.startsWith("http")) {
    const not = document.createElement("p");
    not.className = "film-not";
    not.textContent = "Video, site yayınlanınca burada oynar. Bilgisayarınızda denemek için klasördeki siteyi-ac.bat dosyasına çift tıklayın.";
    if (!document.querySelector(".film-not")) e.currentTarget.after(not);
    return;
  }
  const oynatici = document.createElement("iframe");
  oynatici.src = `https://www.youtube-nocookie.com/embed/${e.currentTarget.dataset.video}?autoplay=1&rel=0&hl=tr`;
  oynatici.title = "Zeytinyağı yapım videosu";
  oynatici.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  oynatici.referrerPolicy = "strict-origin-when-cross-origin";
  oynatici.allowFullscreen = true;
  e.currentTarget.replaceWith(oynatici);
  oynatici.focus();
});

bul("yil").textContent = new Date().getFullYear();
