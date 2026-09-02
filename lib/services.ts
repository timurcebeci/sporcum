import type { IconName } from "@/components/Icons";
import type { SketchName } from "@/components/Decor";

/**
 * Hizmet sayfaları — /hizmetler ve /hizmetler/<slug>
 *
 * Slug'lar arama davranışına göre seçildi (rakip başlıklarında ve arama
 * sonuçlarında geçen ifadeler). Fiyat ve kapsam metinleri lib/content.ts
 * içindeki `pricing` nesnesinden gelir; burada tekrar yazılmaz.
 *
 * KURAL: Bu dosyaya istatistik, müşteri sayısı, "%X artış" veya süre taahhüdü
 * yazılmaz. Yalnızca platformun ve hizmetlerin gerçekten yaptığı işler anlatılır.
 */

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  navLabel: string;
  icon: IconName;
  sketch?: SketchName;
  h1: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string[];
  audience: { title: string; items: string[] };
  features: { title: string; sub?: string; items: { icon: IconName; title: string; text: string }[] };
  process?: { title: string; items: { n: string; title: string; text: string }[] };
  /** pricing bölümünde gösterilecek satırlar; değerler content.ts'ten gelir */
  priceKey: "platform" | "assistant" | "website" | "seoGeo" | "creative" | "ads";
  faq: ServiceFaq[];
  waMessage: string;
  related: string[];
};

export const servicesIndex = {
  slug: "hizmetler",
  eyebrow: "Hizmetler",
  h1: "Spor okulunuz için uçtan uca dijital",
  metaTitle: "Hizmetler — Spor Okulu Yazılımı, Web Sitesi ve Reklam",
  metaDescription:
    "Spor okulları ve kulüpler için yönetim platformu, yapay zeka asistanı, web sitesi, SEO/GEO, kreatif prodüksiyon ve Meta reklam yönetimi.",
  intro:
    "Spor 7/24 yalnızca bir yazılım değil. Kulübün içindeki işleyişi düzenleyen platformla, dışarıdan yeni sporcu getiren dijital çalışmayı aynı yerden yürütüyoruz. Hizmetleri ayrı ayrı da alabilirsiniz.",
  groups: [
    { title: "Kulübün içi", slugs: ["spor-okulu-yonetim-programi", "yapay-zeka-asistani"] },
    {
      title: "Kulübün dışı",
      slugs: ["spor-kulubu-web-sitesi", "seo-ve-geo", "kreatif-produksiyon", "meta-reklam-yonetimi"],
    },
  ],
} as const;

export const services: Service[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "spor-okulu-yonetim-programi",
    navLabel: "Yönetim platformu",
    icon: "chart",
    h1: "Spor okulu yönetim programı",
    eyebrow: "Yönetim platformu",
    metaTitle: "Spor Okulu Yönetim Programı — Aidat, Yoklama, Raporlama",
    metaDescription:
      "Sporcu kaydı, gruplar, yoklama, aidat ve borç takibi, gelir-gider, stok ve raporlama tek panelde. Spor okulları ve kulüpler için yönetim programı.",
    keywords: [
      "spor okulu yönetim programı",
      "spor kulübü yönetim yazılımı",
      "sporcu takip programı",
      "aidat takip programı",
      "yoklama programı",
      "futbol okulu yönetim programı",
      "basketbol okulu yönetim sistemi",
    ],
    intro: [
      "Bir spor okulunun günlük işleyişi birbirine bağlı: sporcuyu kaydedersiniz, bir gruba yazarsınız, o grubun dersinde yoklama alırsınız, ay sonunda aidatı takip edersiniz. Bu adımlar ayrı defterlerde durduğunda her biri elle tekrar girilir.",
      "Spor 7/24 bu zincirin tamamını tek panelde tutar. Bir yerde girdiğiniz bilgi diğerinde hazır bekler; yoklamadan gelen katılım geçmişi de, tahsilattan gelen borç durumu da aynı sporcu kartında görünür.",
    ],
    audience: {
      title: "Kimler kullanıyor",
      items: [
        "Tek branşlı spor okulları — futbol, basketbol, voleybol, yüzme, tenis",
        "Birden çok branşı aynı çatı altında yürüten kulüpler",
        "Yaş gruplarına ayrılmış altyapı takımları",
        "Kayıtlarını hâlâ Excel, defter ve WhatsApp arasında bölüştüren kurumlar",
      ],
    },
    features: {
      title: "Panelde neler var",
      sub: "Sekiz modül birbirini besler; ayrı ayrı değil, tek akış olarak çalışır.",
      items: [], // content.ts'teki platform.items kullanılır
    },
    process: {
      title: "Kurulum nasıl ilerliyor",
      items: [
        { n: "01", title: "Kulübü tanıyoruz", text: "Branşlar, yaş grupları, ders saatleri ve aidat düzeniniz konuşuluyor." },
        { n: "02", title: "Panel kuruluyor", text: "Gruplar, dersler ve ödeme planları kulübünüze göre tanımlanıyor." },
        { n: "03", title: "Veriler aktarılıyor", text: "Mevcut sporcu ve grup kayıtlarınız sisteme taşınıyor." },
        { n: "04", title: "Ekip kullanmaya başlıyor", text: "Antrenörler yoklamayı, yönetim tahsilatı panelden yürütüyor." },
      ],
    },
    priceKey: "platform",
    faq: [
      {
        q: "Mevcut sporcu listemi aktarabilir miyim?",
        a: "Evet. Kurulum aşamasında mevcut sporcu ve grup kayıtlarınızın aktarımı yapılıyor. Verilerinizin hangi biçimde tutulduğuna göre nasıl ilerleyeceğimizi keşif görüşmesinde netleştiriyoruz.",
      },
      {
        q: "Birden fazla branşı aynı panelden yönetebilir miyim?",
        a: "Evet. Gruplar yaş ve branşa göre ayrı ayrı tanımlanır; her grubun kendi ders saati ve antrenörü olur. Raporları hem grup bazında hem kulüp geneli görebilirsiniz.",
      },
      {
        q: "Yoklama nasıl alınıyor?",
        a: "Yoklama ders sırasında birkaç dokunuşla alınır ve katılım geçmişi kendiliğinden birikir; ayrıca bir yere işlemeniz gerekmez.",
      },
      {
        q: "Aidat takibi neyi kapsıyor?",
        a: "Ödeme planları, tahsil edilen tutarlar ve kalan borçlar sporcu bazında görünür. Kulübün nakit akışı, gelir ve gider kalemleri ise ayrı bir kasa ekranından izlenir.",
      },
    ],
    waMessage: "Merhaba, Spor 7/24 yönetim platformu hakkında bilgi almak istiyorum.",
    related: ["yapay-zeka-asistani", "spor-kulubu-web-sitesi"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "yapay-zeka-asistani",
    navLabel: "Yapay zeka asistanı",
    icon: "spark",
    h1: "Spor okulları için yapay zeka asistanı",
    eyebrow: "Yapay zeka asistanı",
    metaTitle: "Yapay Zeka Asistanı — Telefon, WhatsApp ve Instagram",
    metaDescription:
      "Telefonları karşılar, WhatsApp ve Instagram mesajlarını doğal bir dille yanıtlar, reklamlardan gelen potansiyel müşterileri organize eder.",
    keywords: [
      "spor okulu yapay zeka asistanı",
      "veli mesajlarını yanıtlayan asistan",
      "WhatsApp otomatik yanıt spor kulübü",
      "Instagram mesaj yönetimi spor okulu",
      "çağrı karşılama asistanı",
    ],
    intro: [
      "Spor okullarında kayıtların çoğu tek bir mesajla başlıyor: “8 yaş için grubunuz var mı?” Bu mesaj antrenman saatinde geldiğinde çoğu zaman geç yanıtlanıyor ve veli başka bir kulübe yazıyor.",
      "Asistan bu ilk teması karşılıyor. Telefonu açıyor, WhatsApp ve Instagram'a doğal bir dille yanıt veriyor, grup ve saat sorularını cevaplıyor, ilgilenen velileri kayıt akışına taşıyor.",
    ],
    audience: {
      title: "Ne zaman işe yarıyor",
      items: [
        "Mesajların antrenman saatlerinde birikip geç yanıtlandığı kulüplerde",
        "Reklam yayınlayıp gelen mesaj yoğunluğunu karşılayamayan okullarda",
        "Aynı soruların (yaş grubu, saat, ücret, deneme dersi) gün boyu tekrarlandığı yerlerde",
        "Telefona bakacak ayrı bir kişisi olmayan küçük ekiplerde",
      ],
    },
    features: {
      title: "Hangi kanallarda çalışıyor",
      items: [], // content.ts'teki ai.channels kullanılır
    },
    priceKey: "assistant",
    faq: [
      {
        q: "Asistan hangi kanallarda çalışıyor?",
        a: "Telefon, WhatsApp ve Instagram. Gelen çağrıları karşılıyor, WhatsApp ve Instagram mesajlarını doğal bir dille yanıtlıyor, soruları cevaplıyor ve reklamlardan gelen potansiyel müşterileri organize ediyor.",
      },
      {
        q: "Kulübüme özel bilgileri nasıl öğreniyor?",
        a: "Asistanın yanıtları kulübünüzün grup, saat ve süreç bilgilerine göre yapılandırılır. Hangi bilgileri vereceğini ve nerede sizi devreye alacağını kurulumda birlikte belirliyoruz.",
      },
      {
        q: "Cevabını bilmediği bir soru gelirse ne oluyor?",
        a: "Böyle durumlarda konuşmayı size iletir. Asistanın sınırlarını ve hangi konuları doğrudan size aktaracağını kurulumda tanımlıyoruz.",
      },
      {
        q: "Platform almadan sadece asistanı alabilir miyim?",
        a: "Hizmetler ayrı ayrı alınabiliyor. Kulübünüz için hangi kurgunun anlamlı olduğunu görüşmede netleştiriyoruz.",
      },
    ],
    waMessage: "Merhaba, yapay zeka asistanı hakkında bilgi almak istiyorum.",
    related: ["spor-okulu-yonetim-programi", "meta-reklam-yonetimi"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "spor-kulubu-web-sitesi",
    navLabel: "Web sitesi",
    icon: "window",
    sketch: "website",
    h1: "Spor kulübü web sitesi",
    eyebrow: "Web sitesi",
    metaTitle: "Spor Kulübü ve Spor Okulu Web Sitesi Yapımı",
    metaDescription:
      "Spor okulları ve kulüpler için modern altyapıyla, mobil öncelikli ve size özel tasarlanmış web sitesi. Teknik SEO altyapısı ve WhatsApp entegrasyonu dahil.",
    keywords: [
      "spor kulübü web sitesi",
      "spor okulu web sitesi yapımı",
      "futbol okulu web sitesi",
      "spor okulu için mobil uyumlu site",
      "kulüp tanıtım sitesi",
    ],
    intro: [
      "Veli kulübünüzün adını duyduğunda ilk yaptığı şey aramak. Karşısına çıkan sayfa telefonda düzgün açılmıyorsa ya da iletişime geçmesi için form doldurması gerekiyorsa, o temas orada bitiyor.",
      "Kulübünüz için sıfırdan, modern altyapıyla ve mobil öncelikli bir site kuruyoruz. Site yalnızca güzel görünmek için değil, arama motorlarında ve yapay zeka yanıtlarında bulunabilmek için de kuruluyor.",
    ],
    audience: {
      title: "Bu hizmet size uygun mu",
      items: [
        "Hiç web sitesi olmayan, tüm iletişimi Instagram'dan yürüten kulüpler",
        "Sitesi olan ama telefonda düzgün açılmayan kurumlar",
        "Yıllar önce yapılmış, güncellenemeyen altyapıdaki siteler",
        "SEO ve GEO çalışmasına başlamak isteyen ama altyapısı buna uygun olmayanlar",
      ],
    },
    features: {
      title: "Kapsam",
      sub: "Aşağıdaki kalemlerin tamamı tek seferlik fiyata dahildir.",
      items: [], // content.ts'teki pricing.website.scope kullanılır
    },
    priceKey: "website",
    faq: [
      {
        q: "Mevcut sitem varken yenilemem şart mı?",
        a: "SEO ve GEO çalışmaları, web sitesinin modern altyapıyla yenilenmesinden sonra başlar. Eski altyapıda yapılan optimizasyon teknik sınırlar nedeniyle kalıcı sonuç vermez. Mevcut sitenizin durumunu ve nasıl ilerleyeceğimizi görüşmede netleştiriyoruz.",
      },
      {
        q: "Alan adı ve hosting dahil mi?",
        a: "Evet. Hosting, alan adı ve SSL kapsama dahildir.",
      },
      {
        q: "İçerikleri kim yazıyor?",
        a: "Site kurulumunda hizmet, doktor ve iletişim sayfaları hazırlanır. Düzenli içerik üretimi SEO ve GEO paketlerinin kapsamındadır.",
      },
      {
        q: "Site sonradan güncellenebiliyor mu?",
        a: "Güncelleme ihtiyaçlarınızı ve nasıl yürüteceğimizi görüşmede netleştiriyoruz.",
      },
    ],
    waMessage: "Merhaba, web sitesi ve SEO/GEO hizmetiniz hakkında bilgi almak istiyorum.",
    related: ["seo-ve-geo", "kreatif-produksiyon"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "seo-ve-geo",
    navLabel: "SEO ve GEO",
    icon: "search",
    sketch: "search",
    h1: "SEO ve GEO — aramada ve yapay zeka yanıtlarında görünürlük",
    eyebrow: "SEO ve GEO",
    metaTitle: "Spor Okulları için SEO ve GEO Hizmeti",
    metaDescription:
      "Arama sonuçlarında ve yapay zeka yanıtlarında kulübünüzün adının geçmesi için anahtar kelime çalışması, rakip analizi ve düzenli içerik üretimi.",
    keywords: [
      "spor okulu SEO",
      "spor kulübü SEO hizmeti",
      "GEO yapay zeka arama optimizasyonu",
      "ChatGPT'de görünürlük",
      "yerel SEO spor okulu",
    ],
    intro: [
      "Veli artık kulüp ararken yalnızca Google'a yazmıyor. Bir kısmı doğrudan yapay zekaya soruyor: “Kadıköy'de 8 yaş basketbol okulu var mı?” Bu iki arama biçimi farklı çalışıyor ve farklı hazırlık gerektiriyor.",
      "SEO tarafında arama motoru sonuçları için çalışıyoruz: hizmetinize özel anahtar kelime çalışması ve düzenli içerik. GEO tarafında ise markanızın yapay zeka yanıtlarında adının geçmesini hedefliyoruz.",
    ],
    audience: {
      title: "Nereden başlıyoruz",
      items: [
        "Kulübünüzün hangi sorgularda çıkması gerektiğini belirliyoruz",
        "Aynı bölgedeki rakiplerin hangi ifadelerde göründüğüne bakıyoruz",
        "Sitedeki içerik mimarisini bu sorgulara göre kuruyoruz",
        "Aylık içerikle kapsamı genişletiyoruz",
      ],
    },
    features: {
      title: "İki çalışma, iki hedef",
      items: [
        {
          icon: "search",
          title: "SEO — arama motorları",
          text: "Hizmete özel anahtar kelime çalışması ve aylık 2 içerik. Hedef, velinin aradığı ifadede kulübünüzün sonuçlarda çıkması.",
        },
        {
          icon: "spark",
          title: "GEO — yapay zeka aramaları",
          text: "ChatGPT ve yapay zeka arama motorlarında görünürlük, rakip analizi ve aylık 2 içerik. Hedef, yapay zeka bir kulüp önerdiğinde sizin adınızın geçmesi.",
        },
        {
          icon: "layers",
          title: "İkisi birlikte",
          text: "Paket olarak alındığında iki çalışma aynı içerik planı üzerinden yürür ve toplam 4 içerik üretilir.",
        },
      ],
    },
    priceKey: "seoGeo",
    faq: [
      {
        q: "SEO ve GEO arasındaki fark ne?",
        a: "SEO, arama motoru sonuçlarında görünürlük için yapılan çalışmadır; hizmete özel anahtar kelime çalışması ve düzenli içerik üretimini kapsar. GEO ise şunu hedefler: arama artık yalnızca Google'da değil, GEO markanızın yapay zeka yanıtlarında da adının geçmesini hedefler. ChatGPT ve yapay zeka arama motorlarında görünürlük ile rakip analizi bu kapsamda yürütülür.",
      },
      {
        q: "Web sitem yenilenmeden başlayabilir miyiz?",
        a: "SEO ve GEO çalışmaları, web sitesinin modern altyapıyla yenilenmesinden sonra başlar. Eski altyapıda yapılan optimizasyon teknik sınırlar nedeniyle kalıcı sonuç vermez.",
      },
      {
        q: "Ne kadar sürede sonuç alırım?",
        a: "Arama görünürlüğü rekabete, bölgeye ve mevcut sitenizin durumuna göre değişir; süre taahhüdü vermiyoruz. Çalışmanın nasıl ilerleyeceğini ve neyi ölçeceğimizi görüşmede netleştiriyoruz.",
      },
      {
        q: "Aylık içerikleri kim yazıyor?",
        a: "İçerik üretimi paket kapsamındadır. SEO ve GEO ayrı ayrı alındığında aylık 2, paket olarak alındığında toplam 4 içerik üretilir.",
      },
    ],
    waMessage: "Merhaba, SEO ve GEO hizmetiniz hakkında bilgi almak istiyorum.",
    related: ["spor-kulubu-web-sitesi", "meta-reklam-yonetimi"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "kreatif-produksiyon",
    navLabel: "Kreatif prodüksiyon",
    icon: "camera",
    sketch: "production",
    h1: "Spor kulüpleri için kreatif prodüksiyon",
    eyebrow: "Kreatif prodüksiyon",
    metaTitle: "Spor Kulübü İçerik Çekimi ve Kreatif Prodüksiyon",
    metaDescription:
      "Antrenman ve kulüp içeriklerinizin çekimi, kurgusu ve paylaşıma hazır hale getirilmesi. Spor okulları için aylık kreatif prodüksiyon.",
    keywords: [
      "spor kulübü içerik çekimi",
      "spor okulu tanıtım videosu",
      "antrenman video çekimi",
      "sosyal medya içerik prodüksiyonu",
      "reklam görseli hazırlama",
    ],
    intro: [
      "Bir spor okulunun en güçlü anlatısı sahada oluyor: antrenman, maç, çocukların gelişimi. Bu anlar telefonla çekilip klasörde kaldığında kimseye ulaşmıyor.",
      "Antrenman ve kulüp içeriklerinizin çekimini, kurgusunu ve paylaşıma hazır hale getirilmesini üstleniyoruz. Üretilen içerikler hem sosyal medyada hem reklamda kullanılabiliyor.",
    ],
    audience: {
      title: "Nerede kullanılıyor",
      items: [
        "Instagram ve sosyal medya paylaşımları",
        "Meta reklamlarında kullanılacak görsel ve videolar",
        "Web sitesindeki tanıtım bölümleri",
        "Kayıt dönemi duyuruları",
      ],
    },
    features: {
      title: "Süreç",
      items: [
        { icon: "compass", title: "Planlama", text: "O ay hangi içeriklerin çekileceğini ve nerede kullanılacağını birlikte belirliyoruz." },
        { icon: "camera", title: "Çekim", text: "Antrenman ve kulüp içerikleri sahada çekiliyor." },
        { icon: "live", title: "Kurgu ve teslim", text: "Çekimler kurgulanıp paylaşıma hazır hale getiriliyor." },
      ],
    },
    priceKey: "creative",
    faq: [
      {
        q: "Çekim nerede yapılıyor?",
        a: "Antrenman ve kulüp içerikleri kendi tesisinizde çekiliyor. Çekim planını aylık olarak birlikte belirliyoruz.",
      },
      {
        q: "Ayda kaç içerik üretiliyor?",
        a: "Kapsamı ve o ayki planı görüşmede netleştiriyoruz.",
      },
      {
        q: "Çocukların görüntüleri konusunda ne yapılıyor?",
        a: "Veli izinleri kulübün sorumluluğundadır. Hangi içeriklerin paylaşılabileceğini çekim öncesi birlikte belirliyoruz.",
      },
    ],
    waMessage: "Merhaba, kreatif prodüksiyon hizmetiniz hakkında bilgi almak istiyorum.",
    related: ["meta-reklam-yonetimi", "spor-kulubu-web-sitesi"],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "meta-reklam-yonetimi",
    navLabel: "Meta reklam yönetimi",
    icon: "target",
    sketch: "ad",
    h1: "Spor okulları için Meta reklam yönetimi",
    eyebrow: "Meta reklam yönetimi",
    metaTitle: "Spor Okulu Meta (Facebook & Instagram) Reklam Yönetimi",
    metaDescription:
      "Facebook ve Instagram reklam panelinizin kurulumu, yayını ve düzenli takibi. Spor okulları ve kulüpler için Meta reklam yönetimi.",
    keywords: [
      "spor okulu reklam yönetimi",
      "Facebook reklam spor kulübü",
      "Instagram reklam spor okulu",
      "Meta reklam paneli kurulumu",
      "spor okulu kayıt dönemi reklamı",
    ],
    intro: [
      "Spor okullarında kayıtlar sezon başlarında yoğunlaşıyor. O dönemde doğru mahalleye, doğru yaş grubunun velisine ulaşmak, bütçenin nereye gittiğini bilmekle mümkün.",
      "Facebook ve Instagram reklam panelinizin kurulumunu, yayınını ve düzenli takibini üstleniyoruz. Reklamdan gelen mesajlar asistan devredeyse ilk anda karşılanıyor.",
    ],
    audience: {
      title: "Neyi çözüyor",
      items: [
        "Reklam paneli hiç kurulmamış ya da yarım kurulmuş kulüpler",
        "Reklam verip gelen mesajları takip edemeyen ekipler",
        "Bütçenin hangi kampanyaya gittiğini göremeyen kurumlar",
        "Kayıt dönemine planlı girmek isteyen okullar",
      ],
    },
    features: {
      title: "Kapsam",
      items: [
        { icon: "plug", title: "Panel kurulumu", text: "Reklam hesabı, sayfa bağlantıları ve ölçümleme kurulumu yapılıyor." },
        { icon: "target", title: "Yayın", text: "Kampanyalar yayına alınıyor ve düzenli olarak takip ediliyor." },
        { icon: "chart", title: "Takip", text: "Reklamlardan gelen potansiyel müşteriler panelde lead hunisine düşüyor." },
      ],
    },
    priceKey: "ads",
    faq: [
      {
        q: "Reklam bütçesi fiyata dahil mi?",
        a: "Hayır. Aylık ücret panelin kurulumu, yayını ve düzenli takibi içindir; reklam bütçesi Meta'ya ayrıca ödenir. Bütçeyi siz belirlersiniz.",
      },
      {
        q: "Reklamdan gelen mesajlar ne oluyor?",
        a: "Yapay zeka asistanı devredeyse mesajlar ilk anda karşılanıyor. Platform kullanıyorsanız gelen potansiyel müşteriler lead hunisinde takip ediliyor.",
      },
      {
        q: "Hangi sonuçları göreceğim?",
        a: "Kampanyaların nasıl takip edileceğini ve neyi raporlayacağımızı görüşmede netleştiriyoruz. Sonuç taahhüdü vermiyoruz.",
      },
    ],
    waMessage: "Merhaba, Meta reklam yönetimi hizmetiniz hakkında bilgi almak istiyorum.",
    related: ["kreatif-produksiyon", "yapay-zeka-asistani"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
