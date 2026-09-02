/**
 * Sitedeki TÜM metinler ve fiyatlar bu dosyadadır.
 * Fiyat veya metin güncellemesi yalnızca buradan yapılır.
 */

export const site = {
  name: "Spor 7/24",
  domain: "spor7-24.com",
  /** Vercel apex'i www'ye yönlendiriyor; canonical bununla aynı olmalı. */
  url: "https://www.spor7-24.com",
  /** Arama sonucunda kesilmemesi için ≤60 karakter tutulur. */
  title: "Spor 7/24 — Spor Okulu ve Kulüp Yönetim Platformu",
  /** Google ~160 karakterden sonrasını kesiyor. */
  description:
    "Spor okulları ve kulüpler için yapay zeka destekli yönetim platformu. Sporcu kaydı, yoklama, tahsilat ve raporlama tek panelde toplanır.",
  /** Uzun tanım: OG/Twitter kartlarında ve llms.txt'te kullanılır. */
  longDescription:
    "Spor 7/24; spor okulları ve kulüpler için geliştirilmiş yapay zeka destekli yönetim platformu. Sporcu kaydından yoklamaya, tahsilattan reklam yönetimine kadar her şey tek yerde. Web sitesi, SEO/GEO, kreatif prodüksiyon ve reklam yönetimi hizmetleriyle birlikte.",
  locale: "tr_TR",
  ogAlt: "Spor 7/24 — Sporun dijital geleceği",
} as const;

export const contact = {
  /** Yalnızca WhatsApp bağlantısı için kullanılır; sayfada numara olarak gösterilmez. */
  whatsappNumber: "902822555170",
  email: "info@spor7-24.com",
  /** Instagram hesabı hazır olduğunda bu iki alanı doldurun; footer, kapanış
   *  bölümü, Organization şeması ve llms.txt bağlantıyı kendiliğinden gösterir.
   *  Boş bırakıldığında hiçbir yerde Instagram bağlantısı basılmaz. */
  instagramHandle: "",
  instagramUrl: "",
} as const;

/** WhatsApp'a giden hazır mesajlar — bölüm bazlı */
export const waMessages = {
  hero: "Merhaba, Spor 7/24 hakkında bilgi almak istiyorum.",
  header: "Merhaba, Spor 7/24 hakkında bilgi almak istiyorum.",
  float: "Merhaba, Spor 7/24 hakkında bilgi almak istiyorum.",
  pricing: "Merhaba, Spor 7/24 fiyatları hakkında bilgi almak istiyorum.",
  website: "Merhaba, web sitesi ve SEO/GEO hizmetiniz hakkında bilgi almak istiyorum.",
  platform: "Merhaba, Spor 7/24 yönetim platformu hakkında bilgi almak istiyorum.",
  assistant: "Merhaba, yapay zeka asistanı hakkında bilgi almak istiyorum.",
  seoGeo: "Merhaba, SEO ve GEO hizmetiniz hakkında bilgi almak istiyorum.",
  creative: "Merhaba, kreatif prodüksiyon hizmetiniz hakkında bilgi almak istiyorum.",
  ads: "Merhaba, Meta reklam yönetimi hizmetiniz hakkında bilgi almak istiyorum.",
  closing: "Merhaba, Spor 7/24 hakkında bilgi almak istiyorum.",
  demo: "Merhaba, Spor 7/24 için demo talep etmek istiyorum.",
} as const;

/** Tüzel kişi bilgileri. Faturalandırma ve KVKK metninde aynı kaynaktan kullanılır. */
export const company = {
  legalName: "Evizit Teknoloji A.Ş.",
  taxNumberLabel: "VKN",
  taxNumber: "3820508382",
  taxOffice: "Pendik Vergi Dairesi",
  street: "Sanayi Mahallesi, Teknokent Bulvarı No 1/4C, İç Kapı No 313",
  district: "Pendik",
  city: "İstanbul",
  country: "Türkiye",
  countryCode: "TR",
  /** Footer'da tek satır olarak basılan hali */
  addressLine: "Sanayi Mahallesi, Teknokent Bulvarı No 1/4C, İç Kapı No 313, Pendik / İstanbul",
} as const;

export const nav = [
  { label: "Hizmetler", href: "/hizmetler" },
  { label: "Platform", href: "/#platform" },
  { label: "Yapay Zeka", href: "/#yapay-zeka" },
  { label: "Dijital Büyüme", href: "/#dijital-buyume" },
  { label: "Fiyatlar", href: "/#fiyatlar" },
  { label: "İletişim", href: "/#iletisim" },
] as const;

export const hero = {
  eyebrow: "Spor okulları ve kulüpler için",
  h1: "Spor okulunuzu yönetmek hiç bu kadar kolay olmamıştı.",
  sub: "Spor 7/24; spor okulları ve kulüpler için geliştirilmiş yapay zeka destekli yeni nesil yönetim platformu. Sporcu kaydından yoklamaya, tahsilattan reklam yönetimine kadar her şey tek yerde.",
  primaryCta: "WhatsApp'tan demo talep et",
  secondaryCta: "Tanıtım videosunu izle",
  videoSrc: "/spor7-24-tanitim.mp4",
  videoTitle: "Spor 7/24 tanıtım videosu",
  mock: {
    brand: "Spor 7/24",
    menu: ["Panel", "Sporcular", "Gruplar", "Yoklama", "Tahsilat", "Raporlar"],
    pageTitle: "Sporcular",
    pageSub: "Bugünün yoklaması ve aktif sporcu listesi",
    stats: [
      { label: "Aktif sporcu", value: "128" },
      { label: "Bugünkü ders", value: "6" },
    ],
    columns: ["Sporcu", "Grup", "Durum"],
    rows: [
      { name: "Mert Hakan", group: "U14 Basketbol", status: "Aktif" },
      { name: "Elif Doğan", group: "U11 Voleybol", status: "Aktif" },
      { name: "Kerem Aslan", group: "U9 Basketbol", status: "Aktif" },
      { name: "Zeynep Kaya", group: "U16 Yüzme", status: "Aktif" },
    ],
  },
} as const;

export const problem = {
  id: "sorun",
  title: "Excel, defter ve WhatsApp mesajları arasında kaybolmayın.",
  sub: "Sahada geçen bir günün ardından kayıtlar dört ayrı yerde birikiyor. Spor 7/24 hepsini tek bir yerde toplar.",
  items: [
    {
      icon: "wallet",
      title: "Dağınık tahsilat takibi",
      text: "Kimin ödediği, kimin borcu kaldığı farklı defterlerde duruyor. Ay sonunda toplamı çıkarmak ayrı bir iş oluyor.",
    },
    {
      icon: "chat",
      title: "Kaçırılan veli mesajları",
      text: "Gün içinde gelen sorular yoğunlukta gözden kaçabiliyor. Geç dönülen bir mesaj çoğu zaman yeni bir kayıt demek.",
    },
    {
      icon: "clipboard",
      title: "Elle tutulan yoklama",
      text: "Antrenman sonrası kâğıda yazılan yoklama, hafta sonuna kalmadan dijitale aktarılmayı bekliyor.",
    },
    {
      icon: "box",
      title: "Nerede olduğu bilinmeyen stok",
      text: "Forma, malzeme ve ekipmanın hangi bedeni kaç adet kaldı sorusu çoğu zaman tahminle yanıtlanıyor.",
    },
  ],
} as const;

export const platform = {
  id: "platform",
  eyebrow: "Yönetim platformu",
  title: "Bir spor okulunun günlük işleyişi için gereken her şey",
  sub: "Kayıttan raporlamaya kadar tüm süreçler aynı panelde toplanır; her modül diğerini besler.",
  items: [
    { icon: "user", title: "Sporcu kartları", text: "Her sporcunun kaydı, veli bilgisi, grubu ve geçmişi tek bir kartta toplanır." },
    { icon: "users", title: "Gruplar ve dersler", text: "Yaş ve branşa göre gruplar oluşturur, antrenörleri ve ders saatlerini tanımlarsınız." },
    { icon: "check", title: "Yoklama", text: "Yoklama ders sırasında birkaç dokunuşla alınır, katılım geçmişi kendiliğinden birikir." },
    { icon: "calendar", title: "Ders takvimi, kamp ve turnuva", text: "Haftalık ders programı, kamp ve turnuva planları aynı takvim üzerinden yürür." },
    { icon: "wallet", title: "Tahsilat ve borç takibi", text: "Ödeme planları, tahsil edilen tutarlar ve kalan borçlar sporcu bazında görünür." },
    { icon: "cash", title: "Gelir-gider ve kasa", text: "Kulübün nakit akışı, gelir ve gider kalemleri tek kasa ekranından izlenir." },
    { icon: "box", title: "Ürün ve stok", text: "Forma, malzeme ve ekipman stoğu ürün bazında takip edilir, satışlar kasaya işlenir." },
    { icon: "chart", title: "Raporlar ve lead hunisi", text: "Kulübün özet raporları ve gelen potansiyel müşterilerin hangi aşamada olduğu takip edilir." },
  ],
} as const;

export const ai = {
  id: "yapay-zeka",
  eyebrow: "Yapay zeka asistanı",
  title: "Ekibinizde 7/24 çalışan bir asistan.",
  sub: "Telefonları karşılar, WhatsApp ve Instagram mesajlarını doğal bir dille yanıtlar, soruları cevaplar, reklamlardan gelen potansiyel müşterileri organize eder.",
  channels: [
    { icon: "phone", title: "Telefon", text: "Gelen çağrıları karşılar, sık sorulan sorulara yanıt verir, gerektiğinde kaydı size iletir." },
    { icon: "whatsapp", title: "WhatsApp", text: "Veli mesajlarını doğal bir dille yanıtlar; grup, saat ve süreç sorularını gün içinde karşılar." },
    { icon: "instagram", title: "Instagram", text: "Reklamlardan ve profilden gelen mesajları yanıtlar, ilgilenen velileri kayıt akışına taşır." },
  ],
  conversation: {
    parentLabel: "Veli",
    parent: "Merhaba, 8 yaş için basketbol var mı?",
    assistantLabel: "Spor 7/24 Asistan",
    assistant: "Merhaba! U9 grubumuz Salı–Perşembe 17:00'de. Deneme dersi ücretsiz.",
    note: "Örnek konuşma. Asistanın yanıtları kulübünüzün grup, saat ve süreç bilgilerine göre yapılandırılır.",
  },
} as const;

export const growth = {
  id: "dijital-buyume",
  eyebrow: "Dijital büyüme",
  title: "Kulübünüz panelin dışında da görünür olsun.",
  sub: "Platformun yanında, kulübünüzün dijitalde bulunmasını ve anlatılmasını sağlayan hizmetleri de biz yürütüyoruz.",
  items: [
    {
      icon: "globe",
      title: "Web sitesi",
      sketch: "website" as const,
      text: "Kulübünüz için modern altyapıyla, mobil öncelikli ve size özel tasarlanmış bir site kurarız.",
      wa: "website" as const,
    },
    {
      icon: "search",
      title: "SEO ve GEO",
      sketch: "search" as const,
      text: "Arama sonuçlarında ve yapay zeka yanıtlarında kulübünüzün adının geçmesi için düzenli çalışma yürütürüz.",
      wa: "seoGeo" as const,
    },
    {
      icon: "camera",
      title: "Kreatif prodüksiyon",
      sketch: "production" as const,
      text: "Antrenman ve kulüp içeriklerinizin çekimi, kurgusu ve paylaşıma hazır hale getirilmesi.",
      wa: "creative" as const,
    },
    {
      icon: "target",
      title: "Meta reklam yönetimi",
      sketch: "ad" as const,
      text: "Facebook ve Instagram reklam panelinizin kurulumu, yayını ve düzenli takibi bizde olur.",
      wa: "ads" as const,
    },
  ],
  geoNote:
    "Arama artık yalnızca Google'da değil. GEO, markanızın yapay zeka yanıtlarında da adının geçmesini hedefler.",
} as const;

export const prerequisite = {
  id: "on-kosul",
  label: "Ön koşul",
  lines: [
    "SEO ve GEO çalışmaları, web sitesinin modern altyapıyla yenilenmesinden sonra başlar.",
    "Eski altyapıda yapılan optimizasyon teknik sınırlar nedeniyle kalıcı sonuç vermez.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* FİYATLAR — rakamlar birebir. Platform ₺, dijital hizmetler $.        */
/* ------------------------------------------------------------------ */

export const pricing = {
  id: "fiyatlar",
  eyebrow: "Fiyatlar",
  title: "Şeffaf fiyatlandırma",
  sub: "Yönetim platformu Türk lirası, dijital hizmetler Amerikan doları üzerinden fiyatlandırılır.",
  platform: {
    icon: "chart" as const,
    title: "Yönetim platformu",
    plans: [
      { name: "1 yıllık kullanım", price: "25.000 ₺", note: "", badge: "" },
      {
        name: "2 yıllık kullanım",
        price: "40.000 ₺",
        note: "Yıllık 20.000 ₺'ye denk gelir.",
        badge: "%20 avantajlı",
      },
    ],
  },
  assistant: {
    icon: "spark" as const,
    title: "Yapay zeka asistanı",
    price: "$79/ay",
    text: "Telefon, WhatsApp ve Instagram kanallarında çalışan asistan.",
  },
  website: {
    icon: "window" as const,
    title: "Web sitesi — sıfırdan inşa",
    price: "$999",
    priceNote: "tek seferlik",
    scopeTitle: "Kapsam",
    scope: [
      "modern altyapı ve mobil öncelikli özel tasarım",
      "hizmet, doktor ve iletişim sayfaları",
      "teknik SEO altyapısı (site haritası, meta, schema)",
      "yapay zeka aramaları için okunabilir içerik mimarisi",
      "WhatsApp ve Asistan 7/24 entegrasyonu",
      "Analytics ve Meta Pixel",
      "hosting, alan adı, SSL",
    ],
  },
  seoGeo: {
    icon: "search" as const,
    title: "SEO ve GEO",
    cards: [
      {
        name: "SEO",
        price: "$49/ay",
        featured: false,
        badge: "",
        features: ["hizmete özel anahtar kelime çalışması", "aylık 2 içerik"],
      },
      {
        name: "SEO + GEO paket",
        price: "$79/ay",
        featured: true,
        badge: "En çok tercih edilen",
        features: ["ikisi birlikte", "toplam 4 içerik"],
      },
      {
        name: "GEO — yapay zeka arama uyumu",
        price: "$49/ay",
        featured: false,
        badge: "",
        features: [
          "ChatGPT ve yapay zeka arama motorlarında görünürlük",
          "rakip analizi",
          "aylık 2 içerik",
        ],
      },
    ],
  },
  services: [
    { title: "Kreatif prodüksiyon", price: "$299/ay", icon: "camera" as const, wa: "creative" as const },
    { title: "Meta reklam paneli yönetimi", price: "$99/ay", icon: "target" as const, wa: "ads" as const },
  ],
  /** Bölüm altındaki ince gri satır. İlki kalın basılır. */
  footnoteStrong: "Fiyatlara KDV dahil değildir.",
  footnoteRest: "Platform fiyatları ₺, dijital hizmetler $ cinsindendir.",
  cta: "WhatsApp'tan fiyat bilgisi al",
} as const;

export const steps = {
  id: "nasil-basliyoruz",
  eyebrow: "Süreç",
  title: "Nasıl başlıyoruz",
  sub: "Dört adımda kurulumdan yayına.",
  items: [
    { n: "01", icon: "compass", title: "Keşif görüşmesi", text: "Kulübünüzün işleyişini, grup yapısını ve ihtiyaçlarını birlikte konuşuyoruz." },
    { n: "02", icon: "import", title: "Kurulum ve veri aktarımı", text: "Panel kulübünüze göre kuruluyor, mevcut sporcu ve grup kayıtlarınız aktarılıyor." },
    { n: "03", icon: "plug", title: "Web sitesi ve entegrasyonlar", text: "Siteniz kuruluyor; WhatsApp, asistan ve ölçümleme bağlantıları devreye alınıyor." },
    { n: "04", icon: "live", title: "Yayına alma ve aylık takip", text: "Her şey yayına alınıyor, seçtiğiniz hizmetler aylık düzende takip ediliyor." },
  ],
} as const;

export const faq = {
  id: "sss",
  eyebrow: "SSS",
  title: "Sık sorulan sorular",
  sub: "Aklınıza takılan başka bir şey olursa WhatsApp'tan yazmanız yeterli.",
  items: [
    {
      q: "Mevcut öğrenci verilerimi aktarabilir miyim?",
      a: "Evet. Kurulum aşamasında mevcut sporcu ve grup kayıtlarınızın aktarımı yapılıyor. Verilerinizin hangi biçimde tutulduğuna göre nasıl ilerleyeceğimizi keşif görüşmesinde netleştiriyoruz.",
    },
    {
      q: "Yapay zeka asistanı hangi kanallarda çalışıyor?",
      a: "Telefon, WhatsApp ve Instagram. Gelen çağrıları karşılıyor, WhatsApp ve Instagram mesajlarını doğal bir dille yanıtlıyor, soruları cevaplıyor ve reklamlardan gelen potansiyel müşterileri organize ediyor.",
    },
    {
      q: "SEO ve GEO arasındaki fark ne?",
      a: "SEO, arama motoru sonuçlarında görünürlük için yapılan çalışmadır; hizmete özel anahtar kelime çalışması ve düzenli içerik üretimini kapsar. GEO ise şunu hedefler: arama artık yalnızca Google'da değil, GEO markanızın yapay zeka yanıtlarında da adının geçmesini hedefler. ChatGPT ve yapay zeka arama motorlarında görünürlük ile rakip analizi bu kapsamda yürütülür. İkisini birlikte alabileceğiniz bir paket de var.",
    },
    {
      q: "Web sitem varken yenilemem şart mı?",
      a: "SEO ve GEO çalışmaları, web sitesinin modern altyapıyla yenilenmesinden sonra başlar. Eski altyapıda yapılan optimizasyon teknik sınırlar nedeniyle kalıcı sonuç vermez. Mevcut sitenizin durumunu ve nasıl ilerleyeceğimizi görüşmede netleştiriyoruz.",
    },
    {
      q: "Sözleşme süresi ve ödeme nasıl işliyor?",
      a: "Yönetim platformu 1 yıllık (25.000 ₺) veya 2 yıllık (40.000 ₺) kullanım olarak alınıyor. Web sitesi 999 $ tek seferlik; asistan, SEO/GEO, kreatif prodüksiyon ve reklam yönetimi aylık hizmetler. Fiyatlara KDV dahil değildir. Ödeme akışının ayrıntılarını görüşmede netleştiriyoruz.",
    },
    {
      q: "Kurulum ne kadar sürer?",
      a: "Süreç dört adımda ilerliyor: keşif görüşmesi, kurulum ve veri aktarımı, web sitesi ve entegrasyonlar, yayına alma ve aylık takip. Toplam süre kulübünüzün büyüklüğüne ve seçtiğiniz hizmetlere göre değişiyor; takvimi görüşmede netleştiriyoruz.",
    },
  ],
} as const;

export const closing = {
  id: "iletisim",
  title: "Sporun dijital geleceği.",
  sub: "Kulübünüz için nasıl kurgulayacağımızı konuşalım. WhatsApp'tan yazmanız yeterli.",
  cta: "WhatsApp'tan yazın",
} as const;

/* ------------------------------------------------------------------ */
/* GİZLİLİK ve KVKK — /gizlilik sayfası                                */
/*                                                                     */
/* DİKKAT: Bu metin yalnızca sitede teknik olarak doğrulanabilen        */
/* durumları anlatır (formun olmaması, çerezlerin ortam değişkenine     */
/* bağlı çalışması, iletişimin WhatsApp/e-posta üzerinden yürümesi).    */
/* Saklama süreleri ve amaç bazlı hukuki sebepler bilinçli olarak       */
/* yazılmamıştır — bunları hukuk danışmanınızla belirleyip buraya       */
/* eklemeniz gerekir.                                                   */
/* ------------------------------------------------------------------ */

export const privacy = {
  slug: "gizlilik",
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  metaTitle: "Gizlilik ve KVKK Aydınlatma Metni",
  metaDescription:
    `${site.name} (${site.domain}) gizlilik ve KVKK aydınlatma metni. Veri sorumlusu, işlenen veriler, çerezler ve KVKK kapsamındaki haklarınız.`,
  updatedLabel: "Son güncelleme",
  updatedAt: "21 Ağustos 2026",
  intro:
    `Bu metin, ${site.domain} adresindeki tanıtım sitesinin ziyaretçilerine yöneliktir ve 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanmıştır.`,
  sections: [
    {
      id: "veri-sorumlusu",
      title: "Veri sorumlusu",
      paragraphs: [
        `${site.name}, ${company.legalName} tarafından işletilen bir markadır. Kişisel verileriniz, veri sorumlusu sıfatıyla aşağıdaki şirket tarafından işlenir:`,
      ],
      company: true,
    },
    {
      id: "toplanan-veriler",
      title: "Bu sitede hangi veriler toplanıyor?",
      paragraphs: [
        "Sitede iletişim formu bulunmuyor. Site, siz bir işlem yapmadıkça adınız, telefonunuz veya e-postanız gibi bilgileri kendiliğinden toplamaz.",
        "Siteyi ziyaret ettiğinizde, barındırma altyapısı tarafından teknik olarak zorunlu sunucu kayıtları (IP adresi, tarayıcı bilgisi, istek zamanı) tutulabilir. Bu kayıtlar sitenin çalışması ve güvenliği için gereklidir.",
      ],
    },
    {
      id: "iletisim",
      title: "Bizimle iletişime geçtiğinizde",
      paragraphs: [
        "Sitedeki tüm butonlar sizi WhatsApp'a yönlendirir; ayrıca e-posta ile de yazabilirsiniz. Bu kanallardan bize ilettiğiniz bilgiler (adınız, telefon numaranız, kulübünüze dair paylaştığınız bilgiler ve mesaj içeriği) talebinizi yanıtlamak amacıyla işlenir.",
        "WhatsApp üzerinden yürüyen yazışmalar, WhatsApp'ı işleten Meta Platforms altyapısı üzerinden iletilir ve bu hizmetin kendi koşullarına tabidir.",
      ],
    },
    {
      id: "cerezler",
      title: "Çerezler ve ölçümleme",
      paragraphs: [
        "Site, çalışması için zorunlu olmayan hiçbir çerezi kendiliğinden yerleştirmez.",
        "Google Analytics ve Meta Pixel yalnızca ilgili ortam değişkenleri tanımlandığında sayfaya eklenir; tanımlı değilse bu araçlara ait hiçbir kod sayfaya basılmaz. Etkin oldukları durumda, site kullanımını ölçmek ve reklam performansını takip etmek amacıyla çerez ve benzeri teknolojiler aracılığıyla kullanım verisi toplanır.",
        "Tarayıcı ayarlarınızdan çerezleri engelleyebilir veya silebilirsiniz.",
      ],
    },
    {
      id: "aktarim",
      title: "Verilerin aktarımı",
      paragraphs: [
        "Yukarıda anlatılan işleyiş gereği verileriniz şu hizmet sağlayıcıların altyapısında işlenebilir: barındırma için Vercel, ölçümleme etkinse Google (Analytics), reklam ölçümlemesi etkinse ve WhatsApp yazışmalarında Meta Platforms.",
        "Bu sağlayıcıların sunucuları yurt dışında bulunabilir; bu durumda aktarım, KVKK'nın yurt dışına aktarıma ilişkin hükümleri çerçevesinde gerçekleşir.",
      ],
    },
    {
      id: "haklariniz",
      title: "KVKK kapsamındaki haklarınız",
      paragraphs: [
        "Kanun'un 11. maddesi uyarınca veri sorumlusuna başvurarak şu haklarınızı kullanabilirsiniz:",
      ],
      list: [
        "Kişisel verinizin işlenip işlenmediğini öğrenme",
        "İşlenmişse buna ilişkin bilgi talep etme",
        "İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
        "Yurt içinde veya yurt dışında verilerin aktarıldığı üçüncü kişileri bilme",
        "Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini isteme",
        "Kanun'daki şartlar çerçevesinde silinmesini veya yok edilmesini isteme",
        "Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
        "Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonuç ortaya çıkmasına itiraz etme",
        "Kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
      ],
    },
    {
      id: "basvuru",
      title: "Başvuru",
      paragraphs: [
        `Haklarınıza ilişkin taleplerinizi ${contact.email} adresine e-posta ile veya yukarıdaki şirket adresine yazılı olarak iletebilirsiniz. Başvurunuz, Kanun'da öngörülen süre içinde sonuçlandırılır.`,
      ],
    },
  ],
  backLabel: "Ana sayfaya dön",
} as const;

export const footer = {
  tagline: "Spor okulları ve kulüpler için yapay zeka destekli yönetim platformu.",
  copyright: `© ${new Date().getFullYear()} ${site.name}. Tüm hakları saklıdır.`,
  linksTitle: "Bölümler",
  servicesTitle: "Hizmetler",
  contactTitle: "İletişim",
  privacyLabel: "Gizlilik ve KVKK",
} as const;
