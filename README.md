# Spor 7/24 — spor7-24.com

Spor okulları ve kulüpler için yapay zeka destekli yönetim platformunun tek sayfalık
tanıtım sitesi. Next.js (App Router) + TypeScript + Tailwind. Tüm dönüşüm WhatsApp
üzerinden yürür — sitede form yoktur.

---

## Çalıştırma

```bash
npm install
```

```bash
npm run dev
```

Site `http://localhost:3000` adresinde açılır.

Üretim derlemesi:

```bash
npm run build
```

Derlenmiş sürümü yerelde çalıştırmak için:

```bash
npm run start
```

> `npm run dev` ile `npm run build` aynı `.next` klasörünü kullanır. Dev sunucusu
> açıkken build alırsanız dev sunucusunun stilleri 404 vermeye başlar; bu durumda
> dev sunucusunu yeniden başlatın.

---

## İçerik ve fiyat güncelleme

**Sitedeki tüm metinler ve fiyatlar tek dosyada:** [`lib/content.ts`](lib/content.ts)

Bileşenlerin hiçbirinde sabit metin yoktur; hepsi bu dosyadan okunur. Fiyat değişince
yalnızca burayı düzenlemeniz yeterli.

| Ne değişecek | `lib/content.ts` içindeki yer |
|---|---|
| Platform fiyatları (1 ve 2 yıllık) | `pricing.platform.plans` |
| Yapay zeka asistanı fiyatı | `pricing.assistant.price` |
| Web sitesi fiyatı ve kapsam listesi | `pricing.website` |
| SEO / GEO / paket fiyatları | `pricing.seoGeo.cards` |
| Kreatif prodüksiyon ve Meta reklam fiyatı | `pricing.services` |
| KDV satırı | `pricing.footnoteStrong` + `pricing.footnoteRest` |
| Ön koşul metni | `prerequisite.lines` |
| SSS soru ve cevapları | `faq.items` |
| İletişim bilgileri (e-posta, WhatsApp numarası, Instagram) | `contact` |
| Instagram bağlantısı | `contact.instagramHandle` + `instagramUrl` — boşken hiçbir yerde basılmaz |
| Şirket bilgileri (unvan, VKN, vergi dairesi, adres) | `company` — yalnızca KVKK sayfasında |
| Gizlilik / KVKK metni ve güncelleme tarihi | `privacy` |
| Hizmet sayfalarının tüm içeriği | [lib/services.ts](lib/services.ts) |
| Meta başlık / açıklama | `site.title`, `site.description`, `site.longDescription` |
| WhatsApp mesaj şablonları | `waMessages` |
| Menü bağlantıları | `nav` |

**Önemli:** `faq.items` aynı anda hem SSS bölümünü hem de sayfadaki `FAQPage` JSON-LD
şemasını besler ([`lib/jsonld.ts`](lib/jsonld.ts)). Soru-cevap metnini değiştirdiğinizde
şema kendiliğinden güncellenir.

**Fiyat değiştirdiğinizde JSON-LD'yi de güncelleyin:** `SoftwareApplication` şemasındaki
`offers` dizisi sayısal fiyatları ayrıca tutar (`lib/jsonld.ts`). Arama motorlarına
tutarlı veri gitmesi için orayı da düzeltin.

---

## Gizlilik ve KVKK sayfası

`/gizlilik` adresinde ayrı bir sayfa olarak durur ([app/gizlilik/page.tsx](app/gizlilik/page.tsx));
metnin tamamı [lib/content.ts](lib/content.ts) içindeki `privacy` nesnesinden gelir.
Footer'dan bağlantılıdır ve `sitemap.xml` içine dahildir. Meta ve Google reklam
hesapları bir gizlilik politikası URL'si istediğinde bu adresi verebilirsiniz.

Şirket bilgileri `company` nesnesinde tek yerde tutulur ve **yalnızca KVKK
sayfasındaki veri sorumlusu kutusunda** kullanılır. Site genelinde kimlik
Spor 7/24 markasıdır: footer'da künye yoktur, `Organization` JSON-LD şeması ve
`llms.txt` tüzel kişi bilgisi taşımaz.

> KVKK aydınlatma metninde veri sorumlusu **tüzel kişi** olmak zorundadır;
> marka adı bu alanda yeterli değildir. Bu yüzden şirket künyesi o sayfadan
> kaldırılmadı, marka ile şirket ilişkisi metnin başında açıkça yazıldı.

> **Yayına almadan önce hukuk danışmanınıza okutun.** Metin yalnızca sitede
> teknik olarak doğrulanabilen durumları anlatır: form olmadığı, çerezlerin
> ortam değişkenine bağlı çalıştığı, iletişimin WhatsApp ve e-posta üzerinden
> yürüdüğü. **Saklama süreleri ve amaç bazlı hukuki sebepler bilinçli olarak
> yazılmamıştır** — bu bilgiler bize verilmediği için uydurulmadı, sizin
> belirleyip `privacy.sections` içine eklemeniz gerekir. `privacy.updatedAt`
> alanındaki tarihi de her değişiklikte güncelleyin.

---

## Ortam değişkenleri

`.env.example` dosyasını `.env.local` olarak kopyalayın:

```bash
cp .env.example .env.local
```

| Değişken | Açıklama |
|---|---|
| `NEXT_PUBLIC_GA_ID` | Google Analytics ölçüm kimliği (`G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta (Facebook) Pixel kimliği |

İkisi de **isteğe bağlıdır**. Tanımlı değilse ilgili script sayfaya hiç basılmaz —
boş `<script>` etiketi veya kırık istek kalmaz ([`components/Analytics.tsx`](components/Analytics.tsx)).

Vercel'de: **Project → Settings → Environment Variables** altına aynı isimlerle ekleyin
(Production, Preview ve Development için ayrı ayrı). `NEXT_PUBLIC_` önekli değişkenler
tarayıcıya gönderilir, gizli veri koymayın. Değişken ekledikten sonra yeniden deploy edin.

---

## Tanıtım videosu

Hero bölümündeki **"Tanıtım videosunu izle"** butonu yalnızca
`public/spor7-24-tanitim.mp4` dosyası varsa görünür. Dosya yoksa buton hiç basılmaz —
kırık link oluşmaz.

Video eklemek için dosyayı `public/spor7-24-tanitim.mp4` olarak koyup yeniden deploy edin.
Kontrol derleme anında yapılır ([`components/Hero.tsx`](components/Hero.tsx)), bu yüzden
dosyayı ekledikten sonra mutlaka yeni bir build gerekir.

---

## Vercel'e deploy

### 1. Projeyi Vercel'e alın

Depoyu GitHub/GitLab/Bitbucket'a gönderdikten sonra:

1. [vercel.com/new](https://vercel.com/new) → depoyu seçin.
2. Framework olarak **Next.js** otomatik algılanır; build ayarlarını değiştirmeyin.
3. Ortam değişkenlerini (varsa) ekleyin.
4. **Deploy**.

Depo kullanmadan doğrudan göndermek için:

```bash
npx vercel --prod
```

### 2. `spor7-24.com` alan adını bağlama

1. Vercel'de **Project → Settings → Domains**.
2. `spor7-24.com` yazıp **Add** deyin. `www.spor7-24.com` de eklenip apex'e yönlendirilebilir.
3. Vercel size DNS kaydı verir. Alan adı sağlayıcınızın panelinde:

   | Tip | Ad | Değer |
   |---|---|---|
   | `A` | `@` | `76.76.21.21` |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

   Alternatif olarak alan adının nameserver'larını Vercel'e devredebilirsiniz
   (`ns1.vercel-dns.com` / `ns2.vercel-dns.com`); bu durumda A ve CNAME kaydına gerek kalmaz.

   > Vercel panelinde gösterilen değerler yukarıdakinden farklıysa **panelde yazan
   > değerleri** kullanın.

4. DNS yayılmasını bekleyin (genelde birkaç dakika, en fazla birkaç saat). Vercel
   SSL sertifikasını kendiliğinden alır.
5. `spor7-24.com` alan adını **Production** ortamına atayın ve Domains ekranında
   ana (primary) alan adı olarak işaretleyin.

### 3. Deploy sonrası kontrol

- `https://www.spor7-24.com/robots.txt` ve `https://www.spor7-24.com/sitemap.xml` açılıyor mu?
- `https://www.spor7-24.com/opengraph-image` görseli üretiliyor mu?
- Google Search Console'a `spor7-24.com` mülkünü ekleyip site haritasını gönderin.

> **www / apex:** Vercel `spor7-24.com` adresini `www.spor7-24.com`'e 308 ile
> yönlendiriyor. Bu yüzden `site.url` **www'li** yazıldı — canonical, sitemap ve
> Open Graph adreslerinin sunucunun gerçekte servis ettiği adresle aynı olması
> gerekir. Apex'i birincil yapmak isterseniz Vercel → Domains'ten çevirip
> `site.url`'ü de www'siz hale getirin; ikisi birlikte değişmeli.

> Alan adı [`lib/content.ts`](lib/content.ts) içindeki `site.url` değerinden okunur.
> Canonical, Open Graph, `sitemap.xml` ve `robots.txt` hep buradan beslenir. Alan adı
> değişirse yalnızca orayı güncelleyin.

---

## Proje yapısı

```
app/
  layout.tsx            metadata, fontlar, JSON-LD, analytics
  favicon.ico           16/32/48 px, RGBA gömülü PNG'ler
  icon.png              512 px — tarayıcı ve PWA ikonu
  apple-icon.png        180 px — iOS ana ekran ikonu
  page.tsx              bölümlerin sırası
  gizlilik/page.tsx     gizlilik ve KVKK aydınlatma metni
  globals.css           marka renkleri (CSS değişkenleri), beliriş animasyonu
  opengraph-image.tsx   OG görseli koddan üretilir (1200×630)
  sitemap.ts / robots.ts
  llms.txt/route.ts     yapay zeka istemcileri için düz metin döküm
components/
  Logo.tsx              futbol topu + wordmark (inline SVG)
  Icons.tsx             tüm ikonlar — harici ikon paketi yok
  WhatsAppCTA.tsx       sitedeki her WhatsApp butonu bunu kullanır
  FloatingWhatsApp.tsx  mobilde sabit, yukarı kaydırınca beliren buton
  VideoModal.tsx        tanıtım videosu modalı (ESC ile kapanır)
  Reveal.tsx            IntersectionObserver ile scroll'da beliriş
  Header · Hero · Problem · Platform · AIAssistant · Growth ·
  Prerequisite · Pricing · Steps · Faq · Closing · Footer
lib/
  content.ts            TÜM metinler ve fiyatlar
  jsonld.ts             Organization, SoftwareApplication, FAQPage şemaları
```

### Hizmet sayfaları

`/hizmetler` bir hub, altındaki altı sayfa tek bir dinamik route ile üretilir
([app/hizmetler/[slug]/page.tsx](app/hizmetler/[slug]/page.tsx)). İçerik
[lib/services.ts](lib/services.ts) içindeki `services` dizisinden gelir;
yeni hizmet eklemek için diziye bir kayıt eklemek yeterli — sayfa, sitemap,
footer bağlantısı ve llms.txt kendiliğinden güncellenir.

Slug'lar arama davranışına göre seçildi (ör. `spor-okulu-yonetim-programi`,
`spor-kulubu-web-sitesi`). **Slug değiştirmeyin** — sayfa indekslendikten
sonra değişirse yönlendirme gerekir.

Fiyatlar bu dosyada tekrar yazılmaz; `priceKey` alanı üzerinden
[components/ServicePrice.tsx](components/ServicePrice.tsx) `content.ts`'teki
`pricing` nesnesinden okur. Aynı şekilde platform modülleri ve asistan
kanalları da `content.ts`'ten gelir (`features.items` boş bırakıldığında).

**JSON-LD dağılımı:** `Organization` ve `SoftwareApplication` her sayfada
(layout'tan), `FAQPage` yalnızca ana sayfada ve hizmet sayfalarında kendi
soruları ile basılır. Aynı URL'de iki `FAQPage` bulunmamalıdır.

### llms.txt

`/llms.txt` adresinde, yapay zeka istemcilerinin siteyi tek istekte
özetleyebilmesi için düz metin bir döküm üretilir
([app/llms.txt/route.ts](app/llms.txt/route.ts)). İçerik ve fiyatlar
`lib/content.ts`'ten gelir, yani sitedeki fiyatla her zaman aynıdır.
Gelişmekte olan bir konvansiyondur (llmstxt.org); zorunlu bir standart değil,
her istemci okumaz.

### Meta başlık ve açıklama

`site.title` ≤60, `site.description` ≤160 karakter tutulmalıdır — Google
sonrasını keser. Daha uzun anlatım `site.longDescription` içindedir ve
Open Graph / Twitter kartlarında, JSON-LD'de ve llms.txt'te kullanılır.

### İkonlar

`app/` altındaki üç dosya Next tarafından otomatik olarak `<link rel="icon">` ve
`<link rel="apple-touch-icon">` etiketlerine dönüştürülür; elle etiket eklemeyin.
Kaynak logodan üretildiler; grain temizlenip renkler markanın krem/yeşiline
oturtuldu. 16 px girdisi ince çizgiler o boyutta okunmadığı için aynı top daha
kalın çizgiyle yeniden çizilerek hazırlandı.

> ICO içine gömülen PNG'ler **RGBA (renk tipi 6)** olmak zorunda — Next'in ICO
> çözücüsü paletli PNG kabul etmiyor ve derleme "Processing image failed" ile
> düşüyor. İkonları değiştirirseniz buna dikkat edin.

### Teknik notlar

- **Next.js 16 / React 19.** Sürüm düşürmeyin: Next 15.5.x hattı, taşıdığı
  `postcss` ve `sharp` sürümleri nedeniyle güvenlik uyarısı veriyor ve Vercel
  bu sürümlerde derlemeyi durduruyor. `npm audit` sıfır açıkla geçmelidir.
- **Harici bağımlılık yok.** UI kütüphanesi, ikon paketi, animasyon kütüphanesi ve stok
  görsel kullanılmaz. Fontlar `next/font/google` ile kendi sunucumuzdan servis edilir.
- **Animasyon** yalnızca CSS geçişi + `IntersectionObserver`. `prefers-reduced-motion`
  açıksa tüm geçişler kapanır ve içerik doğrudan görünür olur. JavaScript kapalıysa da
  içerik görünür kalır (`.no-js` sınıfı).
- **SSS** `<details>` üzerine kuruludur; JavaScript olmadan da açılıp kapanır.
- **Renkler** `app/globals.css` içinde CSS değişkeni olarak tanımlıdır. Markadaki
  `--muted` (#6E7B76) açık zeminlerde WCAG AA eşiğinin (4.5:1) hemen altında kaldığı için
  gövde metinlerinde bir tık koyu türevi olan `--muted-strong` (#626E69) kullanılır;
  `--muted` marka tokenı olarak korunur.
- **Renk paleti dışına çıkmayın:** gradyan, cam efekti ve neon bilinçli olarak yoktur.

---

## İçerik kuralları

Bu sitede **uydurma veri yoktur ve olmamalıdır**:

- Müşteri adı, logo, yorum veya referans yok.
- İstatistik, oran veya "%X artış" iddiası yok.
- Deneme sürümü, iade garantisi veya süre taahhüdü yok.
- Hero'daki panel maketi CSS ile çizilmiştir; içindeki isimler (Mert Hakan, U14
  Basketbol vb.) açıkça sahte örnek veridir, gerçek ekran görüntüsü değildir.
- SSS'te bilinmeyen bir konu sorulduğunda cevap "görüşmede netleştiriyoruz" der.

Yeni bölüm veya metin eklerken bu kurallara uyun.
