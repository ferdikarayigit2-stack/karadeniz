import sumelaTrabzonImg from '../assets/images/karadeniz_sumela_trabzon_1796761373461.jpg';
import rizeAyderImg from '../assets/images/karadeniz_rize_ayder_1796761373955.jpg';
import amasraSinopCoastImg from '../assets/images/karadeniz_amasra_sinop_coast_1796761374374.jpg';
import kuymakBreakfastImg from '../assets/images/karadeniz_kuymak_breakfast_1796761374087.jpg';
import hamsiTavaImg from '../assets/images/karadeniz_hamsi_tava_1796761374975.jpg';
import pideKaralahanaImg from '../assets/images/karadeniz_pide_karalahana_1796761375358.jpg';

export type SubRegion = 'Doğu Karadeniz' | 'Orta Karadeniz' | 'Batı Karadeniz';

export interface DishItem {
  id: string;
  name: string;
  category: string;
  timing: string;
  description: string;
  ingredients: string[];
  servingNote: string;
  image?: string;
  imageAlt?: string;
}

export interface PlaceItem {
  id: string;
  name: string;
  category: string;
  district: string;
  description: string;
  duration: string;
  bestTime: string;
  highlight: string;
}

export interface KaradenizCity {
  id: string;
  name: string;
  plateCode: string;
  subRegion: SubRegion;
  tagline: string;
  coordinates: string;
  bestSeason: string;
  elevationProfile: string;
  summary: string;
  culinaryCharacter: string;
  signatureDish: string;
  topLandmark: string;
  heroImage?: string;
  heroImageAlt?: string;
  heroCaption?: string;
  motif: 'mountain' | 'tea' | 'coast' | 'canyon' | 'river';
  yemekler: DishItem[];
  gezilecekYerler: PlaceItem[];
  travelTip: string;
}

export const KARADENIZ_CITIES: KaradenizCity[] = [
  {
    id: 'trabzon',
    name: 'Trabzon',
    plateCode: '61',
    subRegion: 'Doğu Karadeniz',
    tagline: 'Sisli dağ eteklerinden kıyıya inen bin yıllık tarih ve bakır tava lezzetleri',
    coordinates: '41°00′K 39°43′D',
    bestSeason: 'Mayıs – Ekim',
    elevationProfile: '0 – 2.700 m',
    summary:
      'İpek Yolu’nun Karadeniz’e açılan kadim kapısı Trabzon, sarp kayalıklara oyulmuş manastırları, zümrüt yeşili yaylaları ve tereyağının başrolde olduğu köklü mutfağıyla bölgenin en güçlü kültür duraklarından biridir. Sabahları yayla peyniriyle uzayan kuymak kokusu, akşamları liman kıyısında taze hamsi ve taş fırın pidesiyle buluşur.',
    culinaryCharacter: 'Tereyağı, mısır unu ve Karadeniz balığı ekseninde şekillenen doyurucu kıyı ve yayla mutfağı.',
    signatureDish: 'Akçaabat Köftesi & Kuymak',
    topLandmark: 'Sümela Manastırı',
    heroImage: sumelaTrabzonImg,
    heroImageAlt: 'Maçka dağlarında sisler arasında Sümela Manastırı',
    heroCaption: 'Levha 01 — Altındere Vadisi yamaçlarına kurulu Sümela Manastırı ve sabah sisi.',
    motif: 'mountain',
    yemekler: [
      {
        id: 'trabzon-kuymak',
        name: 'Kuymak',
        category: 'Kahvaltı',
        timing: 'Sıcak Servis',
        description:
          'İnce öğütülmüş fırınlanmış mısır ununun hakiki Trabzon tereyağında kavrulup yayla telli peyniri (kolot) ile buluşturulmasıyla hazırlanır. Yağı üzerine çıkana kadar kısık ateşte pişirilir.',
        ingredients: ['Trabzon tereyağı', 'Kolot peyniri', 'Kavrulmuş mısır unu', 'Kaynak suyu'],
        servingNote: 'Sıcak bakır sahanda, çıtır köy ekmeği ve demli çay eşliğinde tüketilir.',
        image: kuymakBreakfastImg,
        imageAlt: 'Bakır sahanda erimiş peynirli Trabzon kuymağı ve ince belli bardakta çay',
      },
      {
        id: 'trabzon-akcaabat-kofte',
        name: 'Akçaabat Köftesi',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Coğrafi işaretli Akçaabat köftesi, yalnızca yörede yetişen hayvanların kaburga ve kol etinin sarımsak, bayat ekmek ve tuzla yoğrulup dinlendirilmesiyle hazırlanır; odun kömüründe mühürlenir.',
        ingredients: ['Dana kaburga eti', 'Bayat köy ekmeği', 'Sarımsak', 'Közlenmiş biber'],
        servingNote: 'Yanında piyaz, közlenmiş domates-biber ve fırınlanmış pide dilimleriyle sunulur.',
      },
      {
        id: 'trabzon-pide',
        name: 'Trabzon Yağlı Pidesi',
        category: 'Fırın',
        timing: 'Öğle & Akşam',
        description:
          'Taş fırında yüksek ısıda pişirilen yuvarlak veya uzun kenarlı hamurun içine taze kaşar, kolot ve imansız peynir karışımı konur; fırından çıkar çıkmaz üzerine bol köy tereyağı ve isteğe göre yumurta eklenir.',
        ingredients: ['El açması maya hamuru', 'Trabzon peyniri', 'Köy tereyağı', 'Yumurta'],
        servingNote: 'Pazar sabahlarının ve sahil lokantalarının vazgeçilmez ortak sofrasıdır.',
        image: pideKaralahanaImg,
        imageAlt: 'Odun ateşinde pişmiş yuvarlak Trabzon peynirli pidesi ve karalahana sarması',
      },
      {
        id: 'trabzon-hamsi-tava',
        name: 'Hamsi Tava',
        category: 'Deniz Ürünü',
        timing: 'Sonbahar – Kış',
        description:
          'Kasım ile Şubat ayları arasında yağlanan Karadeniz hamsisi ayıklanıp mısır ununa bulanır, bakır tavaya kuyrukları merkeze gelecek şekilde dizilerek her iki yüzü çıtır kızartılır.',
        ingredients: ['Taze Karadeniz hamsisi', 'Mısır unu', 'Deniz tuzu', 'Limon & Roka'],
        servingNote: 'Kırmızı soğan halkaları, roka ve mısır ekmeğiyle servis edilir.',
        image: hamsiTavaImg,
        imageAlt: 'Bakır tavada dairesel dizilmiş çıtır Karadeniz hamsi tava',
      },
      {
        id: 'trabzon-hamsikoy-sutlaci',
        name: 'Hamsiköy Sütlacı',
        category: 'Tatlı',
        timing: 'Gün Boyu',
        description:
          'Zigana geçidi eteklerindeki Hamsiköy’ün yüksek rakımlı meralarında otlayan ineklerin yağlı sütünden yapılır. Nişasta katılmadan uzun süre kaynatılıp toprak güveçte üzeri nar gibi kızartılır.',
        ingredients: ['Tam yağlı yayla sütü', 'Pirinç', 'Toz şeker', 'Kavrulmuş fındık'],
        servingNote: 'Üzerine bol dövülmüş Giresun veya Trabzon fındığı serpilerek soğuk yenir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'trabzon-sumela',
        name: 'Sümela Manastırı',
        category: 'Tarihi Yapı',
        district: 'Maçka',
        description:
          'Altındere Vadisi’nde deniz seviyesinden yaklaşık 1.150 metre yükseklikte, dik bir kayalığın oyuğuna MS 4. yüzyılda kurulan manastır; freskleri, su kemeri ve vadi manzarasıyla Karadeniz’in en görkemli anıtıdır.',
        duration: '2.5 – 3 Saat',
        bestTime: 'Sabah 09:00 – 11:00',
        highlight: 'Kayalara işlenmiş kaya kilisesi freskleri ve orman patikası yürüyüşü.',
      },
      {
        id: 'trabzon-uzungol',
        name: 'Uzungöl',
        category: 'Tabiat Parkı',
        district: 'Çaykara',
        description:
          'Haldizen Deresi’nin yamaçtan düşen kayalarla kapanması sonucu oluşan heyelan set gölü; çevresini saran ladin ormanları, yayla yolları ve sabah göl yüzeyine çöken sisiyle masalsı bir atmosfer sunar.',
        duration: 'Yarım Gün',
        bestTime: 'Gün Doğumu',
        highlight: 'Seyir terasından göl panoraması ve Karester Yaylası çıkışı.',
      },
      {
        id: 'trabzon-ataturk-kosku',
        name: 'Atatürk Köşkü',
        category: 'Müze & Mimari',
        district: 'Ortahisar (Soğuksu)',
        description:
          '20. yüzyıl başında çam ormanları içinde sivil mimari örneği olarak inşa edilen köşk, Mustafa Kemal Atatürk’ün Trabzon ziyaretlerinde konakladığı ve vasiyetini yazdığı tarihi mekandır.',
        duration: '1 – 1.5 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Dönem mobilyaları, tarihi harita odası ve bakımlı bahçe terası.',
      },
      {
        id: 'trabzon-ayasofya',
        name: 'Trabzon Ayasofya Camii',
        category: 'Tarihi Yapı',
        district: 'Ortahisar',
        description:
          '13. yüzyılda Trabzon İmparatorluğu döneminde inşa edilen yapı, dış cephe taş kabartmaları ve iç mekandaki nadir taş işçiliğiyle Geç Bizans mimarisinin Anadolu’daki önemli örneklerindendir.',
        duration: '1 Saat',
        bestTime: 'Sabah',
        highlight: 'Denize bakan bahçe avlusu ve taş kabartma detayları.',
      },
      {
        id: 'trabzon-boztepe',
        name: 'Boztepe Seyir Terası',
        category: 'Manzara & Kültür',
        district: 'Ortahisar',
        description:
          'Trabzon kent merkezini, limanı ve Karadeniz ufkunu kuşbakışı izleyen tepe, özellikle gün batımında semaverde çay eşliğinde şehrin siluetini seyretmek için en sevilen buluşma noktasıdır.',
        duration: '1.5 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Liman ve şehir ışıkları manzarasında semaver çayı.',
      },
    ],
    travelTip:
      'Sümela Manastırı ve Uzungöl rotasında yaz aylarında dahi ince bir yağmurluk bulundurun; vadi havası öğleden sonra hızla serinleyebilir.',
  },
  {
    id: 'rize',
    name: 'Rize',
    plateCode: '53',
    subRegion: 'Doğu Karadeniz',
    tagline: 'Bulutların üstündeki yaylalar, zümrüt çay bahçeleri ve Fırtına Vadisi',
    coordinates: '41°01′K 40°31′D',
    bestSeason: 'Haziran – Eylül',
    elevationProfile: '0 – 3.937 m (Kaçkar)',
    summary:
      'Türkiye’nin çay başkenti Rize, dik yamaçlara nakış gibi işlenmiş çay bahçeleri ve Kaçkar Dağları’nın buzul vadileriyle doğa tutkunlarının başucu rotasıdır. Tarihi taş kemer köprüleri, bulut denizinin üstünde kalan ahşap yayla evleri ve zengin muhlama kültürüyle her mevsim özgün bir deneyim sunar.',
    culinaryCharacter: 'Çay kültürü, doğal yayla balı, karalahana yemekleri ve mısır unlu geleneksel tarifler.',
    signatureDish: 'Muhlama & Rize Kavurması',
    topLandmark: 'Ayder ve Pokut Yaylaları',
    heroImage: rizeAyderImg,
    heroImageAlt: 'Rize dağlarında teraslanmış çay bahçeleri ve ahşap yayla evi',
    heroCaption: 'Levha 02 — Kaçkar eteklerinde teraslanmış Rize çay bahçeleri ve sabah sisi.',
    motif: 'tea',
    yemekler: [
      {
        id: 'rize-muhlama',
        name: 'Muhlama',
        category: 'Kahvaltı',
        timing: 'Sabah & Öğle',
        description:
          'Rize usulü muhlamada peynir oranı mısır ununa göre daha yüksektir; taze yayla tereyağı eritildikten sonra az miktarda mısır unu kavrulur ve erimeye uygun tel peynir ilave edilerek uzayan ipeksi kıvam elde edilir.',
        ingredients: ['Rize tel peyniri', 'Yayla tereyağı', 'Mısır unu', 'Ilık su'],
        servingNote: 'Taş fırından yeni çıkmış Rize simidi veya mısır ekmeği ile yenir.',
        image: kuymakBreakfastImg,
        imageAlt: 'Bakır tavada uzayan peynirli Rize muhlaması ve siyah çay',
      },
      {
        id: 'rize-kavurmasi',
        name: 'Rize Kavurması',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Yüksek yaylalarda beslenen danaların etinden kendi iç yağı ve tereyağıyla bakır kazanlarda ağır ateşte pişirilen kavurma; lif lif dağılan dokusu ve yoğun aromasıyla yöre lokantalarının baş tacıdır.',
        ingredients: ['Dana eti', 'İç yağı ve tereyağı', 'Kaya tuzu', 'Karabiber'],
        servingNote: 'Genellikle tereyağlı pirinç pilavı veya kuru fasulye ile birlikte servis edilir.',
      },
      {
        id: 'rize-karalahana-corbasi',
        name: 'Karalahana Çorbası',
        category: 'Çorba',
        timing: 'Gün Boyu',
        description:
          'İnce doğranmış karalahana yaprakları, barbunya, kırılmış mısır yarması ve iç yağının ağır ağır kaynatılmasıyla hazırlanan geleneksel Rize kış ve yayla çorbasıdır.',
        ingredients: ['Taze karalahana', 'Barbunya fasulye', 'Mısır yarması', 'Pul biber'],
        servingNote: 'Sıcak mısır ekmeğini içine doğrayarak yemek yöresel adettir.',
      },
      {
        id: 'rize-pepecura',
        name: 'Pepeçura',
        category: 'Tatlı',
        timing: 'Sonbahar',
        description:
          'Rize’ye özgü kokulu siyah üzüm (İsabella üzümü) şırasının mısır unu veya nişasta ile koyulaştırılmasıyla yapılan, rengini ve yoğun aromasını tamamen üzümün kabuğundan alan pelte tatlısıdır.',
        ingredients: ['Kokulu kara üzüm', 'Mısır unu', 'Toz şeker', 'Ceviz içi'],
        servingNote: 'Soğutulup üzerine taze kırılmış ceviz serpilerek sunulur.',
      },
      {
        id: 'rize-simidi',
        name: 'Rize Simidi (Kel Simit)',
        category: 'Fırın',
        timing: 'Sabah',
        description:
          'Susamsız olması nedeniyle "kel simit" olarak anılan bu coğrafi işaretli simit, pekmezli suda haşlanıp odun fırınında pişirildiği için dışı cam gibi çıtır, içi ise yumuşak kalır.',
        ingredients: ['Buğday unu', 'Üzüm pekmezi', 'Maya', 'Tuz'],
        servingNote: 'Taze demlenmiş Rize siyah çayının yanındaki en sade ve klasik eşlikçidir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'rize-ayder',
        name: 'Ayder Yaylası',
        category: 'Yayla & Kaplıca',
        district: 'Çamlıhemşin',
        description:
          '1.350 metre rakımda ladin ve kayın ormanlarıyla çevrili Ayder, Gelin Tülü Şelalesi, şifalı kaplıca suları ve Kaçkar tırmanışlarının başlangıç noktası olmasıyla Rize’nin simge yaylasıdır.',
        duration: 'Tam Gün',
        bestTime: 'Haziran – Eylül',
        highlight: 'Gelin Tülü Şelalesi ve yukarı yayla yürüyüş rotaları.',
      },
      {
        id: 'rize-zilkale',
        name: 'Zilkale',
        category: 'Tarihi Kale',
        district: 'Çamlıhemşin',
        description:
          'Fırtına Deresi’nin 100 metre yukarısındaki sarp kayalık üzerine 14. yüzyılda inşa edilmiş gözetleme kalesi, sekiz köşeli burcu ve vadinin derinliklerine bakan terasıyla nefes kesicidir.',
        duration: '1.5 Saat',
        bestTime: 'Sabah Erken',
        highlight: 'Fırtına Vadisi manzarası ve Palovit Şelalesi ile kombine rota.',
      },
      {
        id: 'rize-pokut',
        name: 'Pokut ve Sal Yaylaları',
        category: 'Yayla & Doğa',
        district: 'Çamlıhemşin',
        description:
          'Yaklaşık 2.050 metre rakımda yer alan Pokut, ayakların altında kalan bulut denizi ve çivisiz ahşap mimarili yayla evleriyle fotoğrafçıların ve doğa yürüyüşçülerinin gözdesidir.',
        duration: 'Tam Gün / Konaklamalı',
        bestTime: 'Temmuz – Eylül',
        highlight: 'Sal Yaylası arası 20 dakikalık orman sırtı yürüyüşü ve gün batımı.',
      },
      {
        id: 'rize-firtina-deresi',
        name: 'Fırtına Deresi ve Kemer Köprüler',
        category: 'Doğa & Mimari',
        district: 'Ardeşen – Çamlıhemşin',
        description:
          'Kaçkarlar’dan doğup Karadeniz’e dökülen berrak dere boyunca sıralanan Osmanlı dönemi tek gözlü taş kemer köprüler (Şenyuva, Mikron) hem mimari hem de rafting deneyimi sunar.',
        duration: '2 – 3 Saat',
        bestTime: 'Mayıs – Ekim',
        highlight: 'Şenyuva (Çinçiva) Köprüsü üzerinde fotoğraf molası.',
      },
      {
        id: 'rize-ziraat-cay',
        name: 'Ziraat Çay Bahçesi',
        category: 'Kültür & Manzara',
        district: 'Merkez',
        description:
          'Şehir merkezinin hemen üzerindeki tepede kurulu çay botanik bahçesi, Türkiye’de çay tarımının tarihini öğrenmek ve Rize körfezine karşı ilk hasat çay yudumlamak için ideal bir duraktır.',
        duration: '1 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Rize körfezi panoraması ve taze demlenmiş beyaz/siyah çay çeşitleri.',
      },
    ],
    travelTip:
      'Pokut ve Gito gibi yüksek yaylalara çıkarken yerden yüksek araç veya bölge şoförlerinin minibüslerini tercih etmeniz güvenli ulaşım sağlar.',
  },
  {
    id: 'artvin',
    name: 'Artvin',
    plateCode: '08',
    subRegion: 'Doğu Karadeniz',
    tagline: 'Buzul gölleri, kanyonlar ve Kafkas esintili yayla kültürü',
    coordinates: '41°11′K 41°49′D',
    bestSeason: 'Mayıs – Ekim',
    elevationProfile: '0 – 3.415 m (Karçal)',
    summary:
      'Çoruh Nehri’nin derin vadileriyle ikiye böldüğü Artvin, Türkiye’nin biyoçeşitliliği en yüksek kentlerinden biridir. Borçka ve Şavşat Karagöl’ün ayna gibi durgun suları, ahşap camileri ve Kafkasya sınırına özgü yemek kültürüyle keşfetmesi en keyifli duraklardandır.',
    culinaryCharacter: 'Kafkas ve Doğu Karadeniz etkilerini harmanlayan hamur işleri, cağ kebabı ve yayla süt ürünleri.',
    signatureDish: 'Silor & Yusufeli Cağ Kebabı',
    topLandmark: 'Borçka Karagöl',
    motif: 'canyon',
    yemekler: [
      {
        id: 'artvin-silor',
        name: 'Silor (Siron)',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'İnce açılan yufkaların sacda kurutulup rulo yapılarak kesilmesi ve üzerine sarımsaklı yoğurt ile kızdırılmış yayla tereyağı dökülmesiyle hazırlanan köklü Artvin lezzetidir.',
        ingredients: ['Sac yufkası', 'Süzme yoğurt', 'Sarımsak', 'Kızgın tereyağı'],
        servingNote: 'Bazı yörelerde ceviz veya kavurma ilavesiyle de zenginleştirilir.',
      },
      {
        id: 'artvin-cag-kebabi',
        name: 'Yusufeli Cağ Kebabı',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Soğan, karabiber ve reyhanla terbiye edilen kuzu veya oğlak etinin yatay şişe geçirilip odun ateşinde döndürülerek pişirilmesiyle hazırlanır; ince kesilerek sıcak lavaşla sunulur.',
        ingredients: ['Yayla kuzusu', 'Soğan', 'Reyhan', 'Lavaş ekmeği'],
        servingNote: 'Yanında közlenmiş domates, acı yeşil biber ve ayranla tüketilir.',
      },
      {
        id: 'artvin-laz-boregi',
        name: 'Artvin Usulü Laz Böreği',
        category: 'Tatlı',
        timing: 'Gün Boyu',
        description:
          'Kırk kata yakın ince açılmış el açması baklavalık yufkanın arasına vanilyalı, hafif karabiber dokunuşlu muhallebi yerleştirilip şerbetlenen çıtır Doğu Karadeniz tatlısıdır.',
        ingredients: ['El açması yufka', 'Sütlü muhallebi', 'Tereyağı', 'Şerbet & Karabiber'],
        servingNote: 'Ilıkken çıtır üst katmanıyla servis edilmesi makbuldür.',
      },
      {
        id: 'artvin-kaygana',
        name: 'Peynirli Kaygana',
        category: 'Kahvaltı',
        timing: 'Sabah',
        description:
          'Taze otlar, yumurta, süt ve unla hazırlanan krep benzeri hamurun tavada tereyağıyla kızartılıp arasına Artvin eritme peyniri konmasıyla yapılan doyurucu yayla kahvaltılığıdır.',
        ingredients: ['Köy yumurtası', 'Taze soğan & maydanoz', 'Eritme peyniri', 'Tereyağı'],
        servingNote: 'Yanında kestane balı veya yayla pekmeziyle tatlı-tuzlu dengede yenir.',
      },
      {
        id: 'artvin-pusurut',
        name: 'Püşürük Çorbası',
        category: 'Çorba',
        timing: 'Kış & Akşam',
        description:
          'Mercimek, erişte ve kurutulmuş ekşi erik pestilinin birlikte pişirilip üzerine naneli tereyağı yakılmasıyla hazırlanan ekşili ve besleyici Artvin yöre çorbasıdır.',
        ingredients: ['Yeşil mercimek', 'Ev eriştesi', 'Erik ekşisi', 'Kuru nane'],
        servingNote: 'Serin Artvin akşamlarında ana yemek öncesi iç ısıtır.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'artvin-borcka-karagol',
        name: 'Borçka Karagöl Tabiat Parkı',
        category: 'Göl & Orman',
        district: 'Borçka',
        description:
          '19. yüzyılda bir heyelan sonucu oluşan göl, çevresini saran karışık yapraklı ve iğne yapraklı ormanların suya yansımasıyla özellikle sonbaharda eşsiz renk şöleni yaratır.',
        duration: '2 – 3 Saat',
        bestTime: 'Eylül – Kasım & İlkbahar',
        highlight: 'Göl çevresi 3 km’lik ahşap yürüyüş parkuru ve sandal gezintisi.',
      },
      {
        id: 'artvin-savsat-karagol',
        name: 'Şavşat Karagöl ve Sahara Yaylası',
        category: 'Milli Park',
        district: 'Şavşat',
        description:
          'Cittaslow (Sakin Şehir) unvanlı Şavşat’ta çam ormanlarının ortasında saklı göl ve çevresindeki ahşap serenderli geleneksel köyler huzurlu bir yayla yaşamı sunar.',
        duration: 'Tam Gün',
        bestTime: 'Haziran – Ekim',
        highlight: 'Meşeli köyü taş ve ahşap evleri ve göl kıyısı yürüyüşü.',
      },
      {
        id: 'artvin-mencuna',
        name: 'Mençuna Şelalesi',
        category: 'Şelale & Kanyon',
        district: 'Arhavi',
        description:
          'Kamilet Vadisi içinde yaklaşık 90 metre yükseklikten dökülen şelale, tarihi Çifte Köprü’yü geçtikten sonra orman içi taş basamaklı bir patikayla ulaşılan doğa harikasıdır.',
        duration: '2.5 Saat',
        bestTime: 'Mayıs – Ağustos',
        highlight: 'Çifte Kemer Köprü ve şelale seyir terası.',
      },
      {
        id: 'artvin-cehennem-deresi',
        name: 'Cehennem Deresi Kanyonu',
        category: 'Kanyon',
        district: 'Ardanuç',
        description:
          'Dünyanın en derin kanyonlarından biri olan bu dar ve sarp geçit, dik kaya duvarları arasındaki yürüyüş parkuruyla jeolojik bir doğa anıtıdır.',
        duration: '1.5 Saat',
        bestTime: 'İlkbahar – Sonbahar',
        highlight: 'Kaya geçidinden vadi tabanına uzanan manzara.',
      },
      {
        id: 'artvin-atatepe',
        name: 'Atatepe',
        category: 'Manzara & Anıt',
        district: 'Merkez',
        description:
          'Artvin şehir merkezine tepeden bakan konumda Çoruh Vadisi’ni ve baraj gölünü panaromik açıdan gören tepe, dev Atatürk heykeli ve seyir teraslarıyla bilinir.',
        duration: '1 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Çoruh Vadisi kuşbakışı manzarası.',
      },
    ],
    travelTip:
      'Borçka Karagöl’den Şavşat’a geçerken Macahel (Camili) Biyosfer Rezerv Alanı yönüne vakit ayırabilirseniz bozulmamış yaşlı orman dokusunu görebilirsiniz.',
  },
  {
    id: 'giresun',
    name: 'Giresun',
    plateCode: '28',
    subRegion: 'Doğu Karadeniz',
    tagline: 'Fındığın anavatanı, kirazın şehri ve Karadeniz’in tek yaşanabilir adası',
    coordinates: '40°54′K 38°23′D',
    bestSeason: 'Mayıs – Eylül',
    elevationProfile: '0 – 3.331 m (Karagöl)',
    summary:
      'Antik çağda kiraz meyvesinin dünyaya adını verdiği Giresun, fındık bahçeleriyle örtülü yamaçları, turkuaz traverten gölleri ve tarih boyunca denizcilere sığınak olmuş adasıyla özgün bir kıyı kentidir. Yabani otların ve fındığın ustalıkla işlendiği mutfağı hafifliğiyle öne çıkar.',
    culinaryCharacter: 'Yabani pancar, taflan, fasulye diblesi ve dünya çapında ünlü Giresun yağlı fındığı.',
    signatureDish: 'Giresun Pidesi & Fasulye Diblesi',
    topLandmark: 'Kuzalan Mavi Göl & Giresun Adası',
    motif: 'coast',
    yemekler: [
      {
        id: 'giresun-pidesi',
        name: 'Giresun Yağlı Pidesi',
        category: 'Fırın',
        timing: 'Öğle & Akşam',
        description:
          'İnce açılmış kıtır kenarlı hamurun içine yöre peyniri, kavurma veya kıyma konup odun ateşinde pişirilen Giresun pidesi, özellikle Pazar günleri ailelerin fırınlara tepsi götürmesi geleneğiyle yaşatılır.',
        ingredients: ['Taş fırın hamuru', 'Çökelek & kaşar', 'Köy tereyağı', 'Satır kıyma'],
        servingNote: 'Sıcakken üzerine tereyağı gezdirilip dilimlenerek yenir.',
      },
      {
        id: 'giresun-dible',
        name: 'Fasulye Diblesi',
        category: 'Sebze Yemeği',
        timing: 'Öğle & Akşam',
        description:
          'Taze yeşil fasulyenin ince doğranıp pirinç, bol soğan, domates ve tereyağıyla susuz veya çok az suyla kendi buharında pilav gibi pişirilmesiyle hazırlanan hafif bir Karadeniz klasiğidir.',
        ingredients: ['Taze yeşil fasulye', 'Baldo pirinç', 'Kuru soğan', 'Tereyağı'],
        servingNote: 'Yanında mısır ekmeği ve ev yapımı yoğurtla mükemmel uyum sağlar.',
      },
      {
        id: 'giresun-taflan',
        name: 'Taflan Tuzlaması Kavurması',
        category: 'Yöresel Sebze',
        timing: 'Kış & İlkbahar',
        description:
          'Karayemiş (taflan) meyvesinin yazın salamurada salamura edilip kışın tuzundan arındırıldıktan sonra soğan ve tereyağıyla kavrulmasıyla elde edilen Giresun’a has eşsiz bir lezzettir.',
        ingredients: ['Salamura taflan', 'Kuru soğan', 'Tereyağı', 'Pul biber'],
        servingNote: 'Kahvaltılarda veya ana yemeklerin yanında meze olarak sunulur.',
      },
      {
        id: 'giresun-pancar-corbasi',
        name: 'Giresun Pancar Çorbası',
        category: 'Çorba',
        timing: 'Gün Boyu',
        description:
          'Giresun’da karalahana "pancar" olarak adlandırılır; iç yağı, mısır yarması, barbunya ve sarımsakla pişirilen çorba şehrin en temel ev yemeğidir.',
        ingredients: ['Karalahana', 'Barbunya', 'Mısır kırması', 'Sarımsak'],
        servingNote: 'Mısır ekmeğiyle birlikte sıcak servis edilir.',
      },
      {
        id: 'giresun-findikli-kadayif',
        name: 'Fındıklı Giresun Kadayıfı',
        category: 'Tatlı',
        timing: 'Gün Boyu',
        description:
          'Yüksek yağ oranıyla ünlü Giresun tombul fındığının iri çekilerek çıtır tel kadayıf katmanları arasına bolca serpilmesi ve tereyağıyla fırınlanmasıyla hazırlanır.',
        ingredients: ['Giresun tombul fındığı', 'Tel kadayıf', 'Tereyağı', 'Doğal şerbet'],
        servingNote: 'Şerbeti hafif tutulur, fındığın kavrulmuş aroması ön plandadır.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'giresun-mavi-gol',
        name: 'Kuzalan Şelalesi ve Mavi Göl',
        category: 'Doğa Harikası',
        district: 'Dereli',
        description:
          'Kireç taşları ve sodalı suyun etkisiyle turkuaz renge bürünen Mavi Göl ve hemen yanındaki Kuzalan Tabiat Parkı traverten şelaleleri, fotoğrafçılar için büyüleyici bir rota sunar.',
        duration: '2.5 Saat',
        bestTime: 'Haziran – Eylül (Berrak Turkuaz)',
        highlight: 'Üç ayrı gölden oluşan Mavi Göl ve traverten basamakları.',
      },
      {
        id: 'giresun-adasi',
        name: 'Giresun Adası',
        category: 'Tarihi & Doğa',
        district: 'Merkez Açıkları',
        description:
          'Doğu Karadeniz’in üzerinde antik kalıntılar barındıran tek adasıdır. Mitolojide Amazon kadınlarına ve Altın Post efsanesine ev sahipliği yaptığı anlatılır; kıyıdan teknelerle ulaşılır.',
        duration: '2 Saat',
        bestTime: 'Mayıs – Eylül',
        highlight: 'Sur kalıntıları, dilek taşı (Hamza Taşı) ve martı kolonileri.',
      },
      {
        id: 'giresun-kalesi',
        name: 'Giresun Kalesi',
        category: 'Tarihi Yapı',
        district: 'Merkez',
        description:
          'Kenti iki koy arasında bölen yarımadanın zirvesinde yer alan kale, MÖ 2. yüzyıla uzanan temelleri, Topal Osman Ağa Anıt Mezarı ve Giresun Adası’nı gören çam gölgeli parkıyla öne çıkar.',
        duration: '1.5 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Zeytinlik Mahallesi manzarası ve tarihi sur yürüyüşü.',
      },
      {
        id: 'giresun-kumbet',
        name: 'Kümbet Yaylası',
        category: 'Yayla',
        district: 'Dereli',
        description:
          '1.640 metre yükseklikte ladin ormanlarıyla çevrili geniş çayırlara sahip Kümbet, kolay ulaşımı ve yaz aylarında düzenlenen yayla şenlikleriyle bölgenin en köklü yayla merkezlerindendir.',
        duration: 'Yarım Gün',
        bestTime: 'Temmuz – Ağustos',
        highlight: 'Aymaç tepesinden yayla panoraması ve orman havası.',
      },
      {
        id: 'giresun-zeytinlik',
        name: 'Zeytinlik Semti Tarihi Evleri',
        category: 'Sivil Mimari',
        district: 'Merkez',
        description:
          '19. yüzyıl sonundan kalma Rum ve Osmanlı dönemi taş-ahşap konakların sıralandığı Arnavut kaldırımlı dar sokaklar, kentin deniz ticareti geçmişini yansıtır.',
        duration: '1 Saat',
        bestTime: 'Sabah veya Akşamüstü',
        highlight: 'Tarihi konak cepheleri ve el sanatları dükkanları.',
      },
    ],
    travelTip:
      'Mavi Göl’ün suyunun en canlı turkuaz tonunu yakalamak için yağışsız birkaç günün ardından güneşli öğle saatlerini tercih edin.',
  },
  {
    id: 'ordu',
    name: 'Ordu',
    plateCode: '52',
    subRegion: 'Orta Karadeniz',
    tagline: 'Boztepe’den uçsuz bucaksız mendereslere uzanan oksijen diyarı',
    coordinates: '40°59′K 37°52′D',
    bestSeason: 'Mayıs – Ekim',
    elevationProfile: '0 – 2.000 m',
    summary:
      'Menderesleriyle ünlü Perşembe Yaylası’nı ve denizin kıyısında yükselen Boztepe’yi kucaklayan Ordu, Türkiye’nin fındık üretiminin kalbidir. Bahar aylarında tepelerden toplanan melocan, galdirik ve sakarca gibi yabani otlarla kurulan sofraları doğallığın en saf halini yansıtır.',
    culinaryCharacter: 'Yenilebilir yabani kır otları (melocan, sakarca, galdirik), Ordu tostu ve yağlı pide.',
    signatureDish: 'Ordu Yağlısı & Melocan Kavurması',
    topLandmark: 'Perşembe Yaylası & Boztepe',
    motif: 'river',
    yemekler: [
      {
        id: 'ordu-yaglisi',
        name: 'Ordu Yağlısı',
        category: 'Fırın',
        timing: 'Öğle & Akşam',
        description:
          'Yuvarlak ve ince açılmış hamurun üzerine kıymalı ya da peynirli harç sürülüp fırınlandıktan sonra bol tereyağıyla lezzetlendirildiği Ordu’ya özgü pide çeşididir.',
        ingredients: ['İnce maya hamuru', 'Dana kıyma', 'Köy tereyağı', 'Baharat'],
        servingNote: 'Sıcak servis edilir; özellikle Perşembe ve merkez fırınlarında meşhurdur.',
      },
      {
        id: 'ordu-melocan',
        name: 'Melocan (Diken Ucu) Kavurması',
        category: 'Yabani Ot',
        timing: 'İlkbahar',
        description:
          'Orman kenarlarında kendiliğinden yetişen taze diken filizlerinin haşlanıp bol soğan, sarımsak ve tereyağıyla kavrulmasıyla hazırlanan yüksek antioksidanlı Ordu lezzetidir.',
        ingredients: ['Taze melocan filizi', 'Kuru soğan', 'Tereyağı', 'Mısır unu'],
        servingNote: 'Üzerine sarımsaklı yoğurt veya yumurta kırılarak sunulur.',
      },
      {
        id: 'ordu-sakarca',
        name: 'Sakarca Mıhlaması',
        category: 'Yabani Ot',
        timing: 'İlkbahar',
        description:
          'Baharda toplanan sakarca bitkisinin ince doğranıp mısır unu ve çırpılmış yumurta eşliğinde tavada börek gibi kızartılmasıyla hazırlanan geleneksel bir köy yemeğidir.',
        ingredients: ['Sakarca otu', 'Mısır unu', 'Yumurta', 'Tereyağı'],
        servingNote: 'Yanında ayran ve köy ekmeğiyle öğle öğünlerinin yıldızıdır.',
      },
      {
        id: 'ordu-tostu',
        name: 'Ordu Tostu',
        category: 'Sokak Lezzeti',
        timing: 'Gün Boyu',
        description:
          'Özel üretilen uzun çıtır tost ekmeğinin içine ince çekilmiş Ordu sucuğu, kaşar ve özel baharatlı salça karışımı sürülüp baskılı ızgarada incecik kızartılarak hazırlanır.',
        ingredients: ['Özel Ordu tost ekmeği', 'Baharatlı sucuk', 'Kaşar peyniri', 'Tereyağı'],
        servingNote: 'Sahil yürüyüşü sonrası en hızlı ve sevilen yerel atıştırmalıktır.',
      },
      {
        id: 'ordu-galdirik',
        name: 'Galdirik Kavurması',
        category: 'Yabani Ot',
        timing: 'İlkbahar – Yaz',
        description:
          'Kaldirik (hodan) bitkisinin saplarının haşlanıp soğan, sarımsak ve pul biberle kavrulmasıyla yapılan, Ordu sofralarının vazgeçilmez sebze tabağıdır.',
        ingredients: ['Galdirik sapları', 'Soğan', 'Sarımsak', 'Sıvı yağ & tereyağı'],
        servingNote: 'Mısır ekmeği ile birlikte ılık yenir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'ordu-boztepe',
        name: 'Boztepe (Teleferik)',
        category: 'Manzara',
        district: 'Altınordu',
        description:
          'Deniz seviyesinden 530 metre yükseklikte konumlanan Boztepe’ye şehir merkezinden kalkan teleferikle 8 dakikada çıkılır; fındık bahçeleri ve Karadeniz kıyı şeridi ayaklar altına serilir.',
        duration: '2 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Teleferik yolculuğu ve tepe çay bahçeleri.',
      },
      {
        id: 'ordu-persembe-yaylasi',
        name: 'Perşembe Yaylası',
        category: 'Yayla & Menderes',
        district: 'Aybastı',
        description:
          '1.500 metre rakımda kıvrılarak akan dünyaca ünlü menderesleri, Çiseli Şelalesi ve tarihi Karga Tepesi ile coğrafya kitaplarına konu olan eşsiz bir yayla platosudur.',
        duration: 'Tam Gün',
        bestTime: 'Haziran – Ağustos',
        highlight: 'Mendereslerin kuşbakışı izlendiği seyir noktası.',
      },
      {
        id: 'ordu-yason-burnu',
        name: 'Yason Burnu Yarımadası',
        category: 'Tarihi & Kıyı',
        district: 'Perşembe',
        description:
          'Denize uzanan doğal bir burun üzerinde 1868 yılında inşa edilen Rum kilisesi ve deniz feneriyle hem gün doğumu hem gün batımının aynı noktadan izlenebildiği nadir bir kıyı alanıdır.',
        duration: '1.5 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Tarihi kilise silueti ve kayalık kıyı yürüyüşü.',
      },
      {
        id: 'ordu-ulugol',
        name: 'Ulugöl Tabiat Parkı',
        category: 'Krater Gölü',
        district: 'Gölköy',
        description:
          'Kayın ve gürgen ormanlarının ortasında saklı heyelan set gölü, özellikle Ekim-Kasım aylarında sarıdan kızılın bin tonuna dönen yaprak örtüsüyle göz kamaştırır.',
        duration: '2.5 Saat',
        bestTime: 'Sonbahar',
        highlight: 'Göl çevresi yürüyüş parkuru ve piknik terasları.',
      },
      {
        id: 'ordu-hoynat-adasi',
        name: 'Hoynat Adası',
        category: 'Kıyı & Kuş Alanı',
        district: 'Perşembe',
        description:
          'Eski denizcilerin sığınak ve depo olarak kullandığı küçük kaya adacığı, günümüzde tepeli karabatakların Türkiye’deki nadir yuva alanlarından biri olarak koruma altındadır.',
        duration: '45 Dakika',
        bestTime: 'Sabah',
        highlight: 'Kıyıdaki seyir terasından ada ve kuş gözlemi.',
      },
    ],
    travelTip:
      'Ordu ile Perşembe arasındaki eski sahil yolunu (Bolaman – Yason hattı) kullanarak denizle iç içe kıvrılan manzaralı bir sürüş yapabilirsiniz.',
  },
  {
    id: 'samsun',
    name: 'Samsun',
    plateCode: '55',
    subRegion: 'Orta Karadeniz',
    tagline: 'Kurtuluş ateşinin yandığı kıyı kenti, deltalar ve Bafra pidesi',
    coordinates: '41°17′K 36°20′D',
    bestSeason: 'Nisan – Ekim',
    elevationProfile: '0 – 1.990 m (Akdağ)',
    summary:
      'Kızılırmak ve Yeşilırmak’ın bereketli deltaları arasında kurulu Samsun, 19 Mayıs 1919’un tarihi mirasını geniş sahil bulvarları ve modern kent yaşamıyla birleştirir. İncecik çıtır Bafra pidesi, Çakallı’nın közde menemeni ve kaz tiridiyle Orta Karadeniz gastronomisinin merkezidir.',
    culinaryCharacter: 'Çıtır kapalı pideler, kaz tiridi, meşhur Çakallı menemeni ve cevizli nokul.',
    signatureDish: 'Bafra Pidesi & Çakallı Menemeni',
    topLandmark: 'Bandırma Vapuru & Şahinkaya Kanyonu',
    motif: 'river',
    yemekler: [
      {
        id: 'samsun-bafra-pidesi',
        name: 'Bafra Pidesi',
        category: 'Fırın',
        timing: 'Öğle & Akşam',
        description:
          'Mayasız veya çok az mayalı hamurun kağıt inceliğinde açılıp içine kavrulmuş soğanlı kıyma harcı konduktan sonra kapalı olarak odun fırınında çıtırlaştırıldığı coğrafi işaretli pidedir.',
        ingredients: ['İnce açılmış hamur', 'Kıyma & soğan harcı', 'Tereyağı', 'Karabiber'],
        servingNote: 'Fırından çıkar çıkmaz üzerine tereyağı sürülür ve parmak kalınlığında dilimlenir.',
      },
      {
        id: 'samsun-cakalli-menemeni',
        name: 'Çakallı Menemeni',
        category: 'Kahvaltı',
        timing: 'Sabah & Öğle',
        description:
          'Samsun–Ankara yolu üzerindeki Çakallı mevkiinde doğan bu özel menemen, kabuksuz rendelenmiş domatesin tereyağıyla uzun süre çektirilip yalnızca yumurta sarısı ve rendelenmiş kaşarla bağlanmasıyla yapılır.',
        ingredients: ['Kabuksuz yaz domatesi', 'Yumurta sarısı', 'Köy tereyağı', 'Kaşar peyniri'],
        servingNote: 'Bakır sahanda fokurdarken sıcak taş fırın ekmeği banılarak yenir.',
      },
      {
        id: 'samsun-kaz-tiridi',
        name: 'Kaz Tiridi',
        category: 'Ana Yemek',
        timing: 'Kış Akşamları',
        description:
          'Kavak, Havza ve Vezirköprü yörelerinin kış geleneği olan kaz tiridi; fırında ağır pişirilmiş kaz etinin suyuna banılmış ince yufkalar ve bulgur pilavıyla büyük sinide servis edilir.',
        ingredients: ['Besili kaz eti', 'Kurutulmuş yufka', 'Kaz yağı', 'Bulgur pilavı'],
        servingNote: 'Kış aylarında kalabalık aile sofralarının tören yemeğidir.',
      },
      {
        id: 'samsun-nokul',
        name: 'Bafra Nokulu',
        category: 'Hamur İşi',
        timing: 'Çay Saati',
        description:
          'Mayalı hamurun incecik açılıp arasına bol dövülmüş ceviz, kuru üzüm ve şeker serpilerek rulo yapılmasıyla hazırlanan, dışı gevrek içi kat kat şerabetsiz tatlı börektir.',
        ingredients: ['Buğday unu', 'Ceviz içi', 'Kuru üzüm', 'Tereyağı'],
        servingNote: 'Bayramların ve ikindi çaylarının uzun süre taze kalan ikramıdır.',
      },
      {
        id: 'samsun-keskek',
        name: 'Samsun Keşkeği',
        category: 'Geleneksel',
        timing: 'Özel Günler',
        description:
          'Dövülmüş aşurelik buğdayın et veya tavuk suyu ile bakır kazanlarda tahta tokmakla saatlerce dövülerek sakız kıvamına getirilmesiyle yapılır.',
        ingredients: ['Aşurelik yarma buğday', 'Et suyu', 'Tereyağı', 'Kırmızı toz biber'],
        servingNote: 'Üzerine kızdırılmış kırmızı biberli tereyağı gezdirilir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'samsun-bandirma-vapuru',
        name: 'Bandırma Vapuru ve Milli Mücadele Parkı',
        category: 'Tarihi Müze',
        district: 'Canik',
        description:
          '19 Mayıs 1919’da Mustafa Kemal Atatürk ve silah arkadaşlarını Samsun’a getiren geminin birebir ölçülerdeki replikası, dönem belgeleri ve balmumu heykelleriyle müze olarak gezilir.',
        duration: '1.5 Saat',
        bestTime: 'Sabah',
        highlight: 'Kaptanköşkü, harita odası ve açık hava anıt parkı.',
      },
      {
        id: 'samsun-sahinkaya',
        name: 'Şahinkaya Kanyonu',
        category: 'Kanyon & Tekne',
        district: 'Vezirköprü',
        description:
          'Altınkaya Baraj Gölü üzerinde yükselen sarp kireçtaşı duvarlarıyla Türkiye’nin en etkileyici su kanyonlarından biridir; turkuaz sularda tekne turları düzenlenir.',
        duration: '3 Saat',
        bestTime: 'Mayıs – Ekim',
        highlight: 'Kanyon içinden geçen 1 saatlik tekne turu ve seyir terası.',
      },
      {
        id: 'samsun-kizilirmak-deltasi',
        name: 'Kızılırmak Deltası Kuş Cenneti',
        category: 'UNESCO Doğa Alanı',
        district: 'Bafra – 19 Mayıs',
        description:
          'UNESCO Dünya Mirası Geçici Listesi’nde yer alan delta, 350’den fazla kuş türüne, özgürce dolaşan yılkı atlarına ve subasar ormanlarına ev sahipliği yapar.',
        duration: 'Yarım Gün',
        bestTime: 'İlkbahar & Sonbahar Göç Dönemi',
        highlight: 'Gözlem kuleleri, bisiklet rotası ve yılkı atları.',
      },
      {
        id: 'samsun-amisos',
        name: 'Amisos Tepesi ve Tümülüsler',
        category: 'Arkeoloji',
        district: 'İlkadım',
        description:
          'Helenistik döneme ait Pontus Krallığı mezar odalarının bulunduğu tepeye teleferikle çıkılabilir; Batı Park sahiline hakim panoramik bir seyir noktasıdır.',
        duration: '1.5 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Antik mezar odaları ve sahil teleferik hattı.',
      },
      {
        id: 'samsun-onur-aniti',
        name: 'Onur Anıtı (Atatürk Parkı)',
        category: 'Anıt & Meydan',
        district: 'İlkadım',
        description:
          'Avusturyalı heykeltıraş Heinrich Krippel tarafından 1931’de yapılan şaha kalkmış at üzerindeki Atatürk heykeli, şehrin simgesi ve kent belleğinin merkezidir.',
        duration: '30 Dakika',
        bestTime: 'Gün Boyu',
        highlight: 'Anıt rölyefleri ve tarihi park yürüyüşü.',
      },
    ],
    travelTip:
      'Samsun merkezde sahil boyunca uzanan tramvay hattı ile Bandırma Vapuru’ndan Batı Park Amisos Tepesi’ne kolayca ulaşabilirsiniz.',
  },
  {
    id: 'sinop',
    name: 'Sinop',
    plateCode: '57',
    subRegion: 'Orta Karadeniz',
    tagline: 'Anadolu’nun en kuzey ucu, fiyort koylar ve cevizli Sinop mantısı',
    coordinates: '42°01′K 35°09′D',
    bestSeason: 'Mayıs – Eylül',
    elevationProfile: '0 – 1.600 m (Küre)',
    summary:
      'Üç tarafı denizle çevrili Boztepe Yarımadası üzerine kurulu Sinop, doğal limanı, trafik ışığı olmayan sakin ritmi ve binlerce yıllık kale surlarıyla huzurlu bir liman kentidir. Türkiye’nin en kuzey noktası İnceburun’dan Hamsilos’un fiyort görünümlü koyuna uzanan coğrafyası büyüleyicidir.',
    culinaryCharacter: 'İki farklı sosla sunulan kulak hamuru mantısı, nokul, kestane ve taze kıyı balıkları.',
    signatureDish: 'Cevizli Sinop Mantısı & Nokul',
    topLandmark: 'Tarihi Sinop Cezaevi & Hamsilos Koyu',
    heroImage: amasraSinopCoastImg,
    heroImageAlt: 'Karadeniz yarımadasında tarihi taş kale surları ve sakin balıkçı limanı',
    heroCaption: 'Levha 03 — Yarımada surları ve doğal limanıyla Karadeniz kıyı yerleşim dokusu.',
    motif: 'coast',
    yemekler: [
      {
        id: 'sinop-mantisi',
        name: 'Sinop Mantısı',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'İnce açılan kare hamurların kıymalı harçla dört köşesinden kapatılıp haşlanmasıyla yapılır. En belirgin özelliği aynı tabağın yarısının sarımsaklı yoğurtla, diğer yarısının ise tereyağı ve iri dövülmüş cevizle servis edilmesidir.',
        ingredients: ['El açması mantı hamuru', 'Kıyma harcı', 'Sarımsaklı yoğurt', 'Ceviz & tereyağı'],
        servingNote: 'Tek porsiyonda hem yoğurtlu hem cevizli iki lezzet bir arada tadılır.',
      },
      {
        id: 'sinop-nokul',
        name: 'Sinop Nokulu',
        category: 'Hamur İşi',
        timing: 'Gün Boyu',
        description:
          'Sinop usulünde kıyma-soğanlı tuzlu veya ceviz-kuru üzümlü tatlı çeşitleri bulunur; ince katmanları arasında tereyağı çıtırlığı belirgindir.',
        ingredients: ['Mayalı hamur', 'Ceviz & üzüm veya kıyma', 'Tereyağı', 'Yumurta sarısı'],
        servingNote: 'Uzun yolculuklar için fırından taze alınarak yanına çay eşlik edilir.',
      },
      {
        id: 'sinop-islama',
        name: 'Sinop Islama',
        category: 'Geleneksel',
        timing: 'Öğle & Akşam',
        description:
          'Kurutulmuş yufkaların tavuk veya et suyuna batırılarak tepsiye dizilmesi, katların arasına haşlanmış didiklenmiş tavuk eti ve ceviz serpilip tereyağı gezdirilmesiyle hazırlanan köklü bir yemektir.',
        ingredients: ['Kuru yufka', 'Köy tavuğu', 'İri kıyılmış ceviz', 'Tereyağı'],
        servingNote: 'Sıcakken kaşıkla servis edilir.',
      },
      {
        id: 'sinop-mamalika',
        name: 'Mamalika (Mısır Pastası)',
        category: 'Yöresel',
        timing: 'Kahvaltı & Akşam',
        description:
          'Sıcak suda mısır ununun koyu muhallebi kıvamında pişirilip tepsiye yayılması, soğuyup dilimlendikten sonra üzerine eritilmiş tereyağı, çökelek veya pekmez dökülerek sunulmasıyla hazırlanır.',
        ingredients: ['Mısır unu', 'Tereyağı', 'Çökelek peyniri', 'Su'],
        servingNote: 'Tatlı sevenler için üzüm pekmeziyle de servis edilebilir.',
      },
      {
        id: 'sinop-katlama',
        name: 'Sinop Katlaması',
        category: 'Tatlı',
        timing: 'Çay Saati',
        description:
          'Kat kat açılan hamurun yağlanıp katlanarak sac veya tavada kızartıldıktan sonra üzerine pudra şekeri ya da bal gezdirildiği çıtır hamur tatlısıdır.',
        ingredients: ['Un', 'Tereyağı', 'Pudra şekeri veya bal', 'Süt'],
        servingNote: 'Sıcak kahvaltıların ve ikindi sofralarının sevilen lezzetidir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'sinop-cezaevi',
        name: 'Tarihi Sinop Cezaevi ve Müzesi',
        category: 'Tarihi Yapı',
        district: 'Merkez',
        description:
          'Üç tarafı yüksek kale surlarıyla çevrili olan ve Sabahattin Ali’nin "Aldırma Gönül" şiirini yazdığı tarihi yapı; koğuşları, taş avluları ve deniz sesiyle derin bir tarih atmosferi taşır.',
        duration: '1.5 Saat',
        bestTime: 'Sabah',
        highlight: 'Sabahattin Ali koğuşu ve tersane surları.',
      },
      {
        id: 'sinop-hamsilos',
        name: 'Hamsilos Koyu',
        category: 'Tabiat Parkı',
        district: 'Merkez (Akliman)',
        description:
          'Denizin kara içine bir nehir gibi sokulduğu bu doğal koy, rüzgarsız ayna gibi suyu ve kıyıya kadar inen çam ormanlarıyla Türkiye’nin en fotojenik kıyı girintilerinden biridir.',
        duration: '1.5 Saat',
        bestTime: 'Sabah Erken',
        highlight: 'Akliman kıyısı yürüyüşü ve koy seyir noktaları.',
      },
      {
        id: 'sinop-inceburun',
        name: 'İnceburun Deniz Feneri',
        category: 'Coğrafi Nokta',
        district: 'Merkez',
        description:
          '42°06′ kuzey enlemiyle Anadolu’nun en kuzey ucunu oluşturan volkanik kayalık burunda 1863 yılından beri gemilere yol gösteren beyaz deniz feneri bulunur.',
        duration: '1 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Dalgaların kayalara vurduğu uç noktada gün batımı.',
      },
      {
        id: 'sinop-erfelek',
        name: 'Erfelek Tatlıca Şelaleleri',
        category: 'Şelale Parkuru',
        district: 'Erfelek',
        description:
          'Aynı vadi boyunca basamak basamak sıralanmış 28 irili ufaklı şelaleden oluşan parkurda kayın ormanları arasında suyun sesini takip ederek tırmanış yapılır.',
        duration: '3 Saat',
        bestTime: 'Mayıs – Eylül',
        highlight: 'Şelaleler boyunca uzanan orman patikası ve seyir köprüleri.',
      },
      {
        id: 'sinop-boyabat-kalesi',
        name: 'Boyabat Kalesi ve Bazalt Kayalıkları',
        category: 'Tarih & Jeoloji',
        district: 'Boyabat',
        description:
          'Gökırmak Vadisi’ne hakim sarp bir tepe üzerinde yükselen kale ve yakınındaki altıgen sütunlu bazalt kayalıklar iç kesimin en etkileyici duraklarıdır.',
        duration: '2 Saat',
        bestTime: 'İlkbahar – Sonbahar',
        highlight: 'Kale surlarından Gökırmak manzarası ve bazalt sütunlar.',
      },
    ],
    travelTip:
      'Sinop yarımadasında liman boyunca akşam yürüyüşü yapıp limana bakan aile lokantalarında çift soslu Sinop mantısı deneyebilirsiniz.',
  },
  {
    id: 'amasya',
    name: 'Amasya',
    plateCode: '05',
    subRegion: 'Orta Karadeniz',
    tagline: 'Yeşilırmak kıyısında şehzadeler şehri, kaya mezarları ve misket elması',
    coordinates: '40°39′K 35°50′D',
    bestSeason: 'Nisan – Haziran / Eylül – Ekim',
    elevationProfile: '390 – 2.062 m (Akdağ)',
    summary:
      'Yeşilırmak’ın sarp Harşena Dağı eteklerinden kıvrılarak aktığı Amasya, iki bin yıllık Pontus Kral Kaya Mezarları ile Osmanlı Yalıboyu konaklarını tek bir karede buluşturan açık hava müzesidir. Baklalı dolması, haşhaşlı çöreği ve kokulu misket elmasıyla iç Karadeniz’in gastronomi hazinesidir.',
    culinaryCharacter: 'Osmanlı saray ve şehzade mutfağı mirasından süzülen etli dolmalar, çörekler ve elmalı tatlılar.',
    signatureDish: 'Baklalı Dolma & Amasya Çöreği',
    topLandmark: 'Kral Kaya Mezarları & Yalıboyu Evleri',
    motif: 'river',
    yemekler: [
      {
        id: 'amasya-baklali-dolma',
        name: 'Baklalı Dolma',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Kuru bakla içi, yarma buğday ve iri doğranmış kemikli etin taze asma yaprağına sarılıp ağır ateşte pişirilmesiyle yapılan coğrafi işaretli Amasya şölen yemeğidir.',
        ingredients: ['Kuru iç bakla', 'Dövme yarma', 'Asma yaprağı', 'Kemikli kuzu eti'],
        servingNote: 'Geniş bir siniye ters çevrilerek sıcak servis edilir.',
      },
      {
        id: 'amasya-coregi',
        name: 'Amasya Çöreği',
        category: 'Fırın',
        timing: 'Sabah & Çay Saati',
        description:
          'İç harcında ezilmiş siyah haşhaş ve dövülmüş ceviz bulunan, mayalı hamurun kat kat sarılarak taş fırında kızartıldığı mis kokulu geleneksel çörektir.',
        ingredients: ['Siyah haşhaş ezmesi', 'Ceviz içi', 'Mayalı hamur', 'Tereyağı'],
        servingNote: 'Sıcakken katları tel tel ayrılır; çay saatlerinin baş konuğudur.',
      },
      {
        id: 'amasya-toyga',
        name: 'Toyga Çorbası',
        category: 'Çorba',
        timing: 'Gün Boyu',
        description:
          'Yarma buğday, nohut ve süzme yoğurtla bağlanan, üzerine kızdırılmış kuru naneli tereyağı dökülen geleneksel Amasya yoğurt çorbasıdır.',
        ingredients: ['Süzme yoğurt', 'Yarma buğday', 'Nohut', 'Kuru nane'],
        servingNote: 'Yazın soğuk, kışın ise sıcak olarak içilir.',
      },
      {
        id: 'amasya-keskek',
        name: 'Amasya Keşkeği',
        category: 'Ana Yemek',
        timing: 'Özel Günler',
        description:
          'Odun ateşinde çömlek içinde gece boyu pişirilen çömlek keşkeği, Amasya usulünde kuşbaşı et, nohut ve dövme buğdayın eriyip bütünleşmesiyle hazırlanır.',
        ingredients: ['Çömlek buğdayı', 'Kuşbaşı et', 'Nohut', 'Salçalı tereyağı'],
        servingNote: 'Üzerine tereyağlı sos gezdirilip sıcak sunulur.',
      },
      {
        id: 'amasya-elma-tatlisi',
        name: 'Amasya Elma Tatlısı',
        category: 'Tatlı',
        timing: 'Akşam',
        description:
          'Coğrafi işaretli küçük ve aromatik Amasya misket elmalarının oyularak tarçınlı ve cevizli harçla doldurulup hafif şerbette pişirilmesiyle yapılır.',
        ingredients: ['Amasya misket elması', 'Ceviz', 'Tarçın', 'Kaymak'],
        servingNote: 'Üzerine bir top manda kaymağı konarak servis edilir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'amasya-kaya-mezarlari',
        name: 'Kral Kaya Mezarları',
        category: 'Antik Miras',
        district: 'Merkez (Harşena)',
        description:
          'MÖ 3. yüzyılda Pontus kralları için kalker kayalıkların yüzüne oyulan anıtsal mezar odaları, özellikle gece aydınlatmasıyla Yeşilırmak üzerinden büyüleyici görünür.',
        duration: '1.5 Saat',
        bestTime: 'Sabah veya Akşamüstü',
        highlight: 'Kayaya oyulmuş tünellerden geçerek şehri tepeden izlemek.',
      },
      {
        id: 'amasya-yaliboyu',
        name: 'Yalıboyu Evleri ve Hazeranlar Konağı',
        category: 'Sivil Mimari',
        district: 'Merkez',
        description:
          'Yeşilırmak kıyısı boyunca yan yana dizilen 19. yüzyıl ahşap-kerpiç Osmanlı konakları, nehir üzerindeki tarihi köprülerle birlikte Amasya’nın kartpostal siluetini oluşturur.',
        duration: '2 Saat',
        bestTime: 'Gün Batımı & Gece',
        highlight: 'Hazeranlar Konağı etnografya bölümü ve nehir kıyısı yürüyüşü.',
      },
      {
        id: 'amasya-kalesi',
        name: 'Amasya (Harşena) Kalesi',
        category: 'Tarihi Kale',
        district: 'Merkez',
        description:
          'Harşena Dağı’nın zirvesinde yer alan kale, içindeki Cilanbolu su kuyusu, zindanlar ve sarp burçlarıyla tüm Yeşilırmak vadisini kontrol eden stratejik bir anıttır.',
        duration: '1.5 Saat',
        bestTime: 'Sabah',
        highlight: 'Zirveden 360 derece Amasya vadisi manzarası.',
      },
      {
        id: 'amasya-bayezid',
        name: 'II. Bayezid Külliyesi',
        category: 'Osmanlı Mimarisi',
        district: 'Merkez',
        description:
          '1486 yılında inşa edilen külliye, çift minareli camisi, medresesi ve ulu çınarlı geniş avlusuyla erken Osmanlı mimarisinin zarafetini taşır.',
        duration: '1 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Avludaki tarihi şadırvan ve minyatür Amasya maket müzesi.',
      },
      {
        id: 'amasya-ferhat-sirin',
        name: 'Ferhat ile Şirin Su Kanalı',
        category: 'Tarihi & Efsane',
        district: 'Merkez Yakını',
        description:
          'Roma döneminde şehre su getirmek amacıyla dağ kayaları oyularak açılan tarihi su kanalı, Anadolu’nun en bilinen halk efsanelerinden biriyle özdeşleşmiştir.',
        duration: '45 Dakika',
        bestTime: 'Gün Boyu',
        highlight: 'Kayalara oyulmuş antik su kanalı kesitleri.',
      },
    ],
    travelTip:
      'Amasya’yı akşam karanlığı çöktükten sonra mutlaka Yeşilırmak kıyısındaki köprülerden izleyin; kaya mezarları ve Yalıboyu ışıkları suya kusursuz yansır.',
  },
  {
    id: 'tokat',
    name: 'Tokat',
    plateCode: '60',
    subRegion: 'Orta Karadeniz',
    tagline: 'Taşhan avluları, Ballıca sarkıtları ve odun ateşinde Tokat kebabı',
    coordinates: '40°19′K 36°33′D',
    bestSeason: 'Nisan – Ekim',
    elevationProfile: '623 – 2.416 m',
    summary:
      'Kelkit ve Yeşilırmak vadilerinin kavşağında binlerce yıllık medeniyet katmanlarını barındıran Tokat, 900 adımda 900 yıllık tarih sunan Sulusokak aksı ve dünyaca ünlü Ballıca Mağarası ile şaşırtıcı bir zenginlik taşır. Özel taş ocaklarında pişen Tokat kebabı ve soğuk bat yemeği mutfağının başyapıtlarıdır.',
    culinaryCharacter: 'Köz patlıcanlı Tokat kebabı, incecik Erbaa bağ yaprağı, soğuk yeşil mercimekli bat ve Zile pekmezi.',
    signatureDish: 'Tokat Kebabı & Bat',
    topLandmark: 'Ballıca Mağarası & Taşhan',
    motif: 'canyon',
    yemekler: [
      {
        id: 'tokat-kebabi',
        name: 'Tokat Kebabı',
        category: 'Ana Yemek',
        timing: 'Nisan – Ekim',
        description:
          'Karayaka kuzusunun kaburga eti, taze patlıcan, domates, patates, yeşil biber ve bütün sarımsakların dikey şişlere dizilip özel Tokat kebabı ocağında iki yandan odun ateşiyle pişirilmesiyle yapılır.',
        ingredients: ['Karayaka kuzu eti', 'Kemer patlıcan', 'Bütün sarımsak', 'Domates & biber'],
        servingNote: 'Kuyruk yağı damlayan sıcak tepsi içindeki lavaşların üzerine çekilerek sunulur.',
      },
      {
        id: 'tokat-bat',
        name: 'Tokat Batı',
        category: 'Soğuk Yemek',
        timing: 'Öğle & İkindi',
        description:
          'Haşlanmış yeşil mercimek, ince bulgur (düğü), salça, bol taze soğan, dereotu, reyhan ve ceviz içinin soğuk suyla karıştırılıp taze asma yaprağına kaşıklanarak yendiği serinletici yöre lezzetidir.',
        ingredients: ['Yeşil mercimek', 'İnce bulgur', 'Ceviz içi', 'Taze asma yaprağı'],
        servingNote: 'Kısır benzeri kıvamından farklı olarak daha sulu ve kaşıkla tüketilir.',
      },
      {
        id: 'tokat-yaprak-sarma',
        name: 'Baklalı Tokat Yaprak Sarması',
        category: 'Ana Yemek',
        timing: 'Gün Boyu',
        description:
          'Damarsız ince Erbaa ve Kazova bağ yapraklarının iç bakla, yarma ve kemikli et harcıyla kalem gibi sarılıp ağır ateşte pişirilmesiyle hazırlanır.',
        ingredients: ['Tokat narince yaprağı', 'Kuru iç bakla', 'Yarma', 'Kuzu eti'],
        servingNote: 'Üzerine tereyağlı sos veya sarımsaklı yoğurt ile sunulabilir.',
      },
      {
        id: 'tokat-coregi',
        name: 'Tokat Yağlısı (Cevizli Çörek)',
        category: 'Fırın',
        timing: 'Sabah',
        description:
          'Tel tel açılan mayalı hamurun tereyağı ve dövülmüş cevizle katlanıp fırınlandığı, kahvaltıların vazgeçilmez yerel hamur işidir.',
        ingredients: ['Un', 'Köy tereyağı', 'Ceviz içi', 'Maya'],
        servingNote: 'Yanında taze demlenmiş çay ve Tokat tulum peyniriyle tüketilir.',
      },
      {
        id: 'tokat-zile-pekmezi',
        name: 'Zile Pekmezi',
        category: 'Tatlı',
        timing: 'Kahvaltı',
        description:
          'Narince üzüm şırasının pekmez toprağıyla kestirilip yumurta akıyla çırpılarak kar beyazı ve yoğun kıvamlı hale getirildiği köklü bir pekmez çeşididir.',
        ingredients: ['Narince üzümü', 'Pekmez toprağı', 'Yumurta akı'],
        servingNote: 'Sade veya ceviz içi batırılarak enerji kaynağı olarak tüketilir.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'tokat-ballica',
        name: 'Ballıca Mağarası',
        category: 'Tabiat Parkı',
        district: 'Pazar',
        description:
          'Dünyanın en büyük ve en görkemli mağaralarından biri olan Ballıca, nadir soğan sarkıtları, devasa galerileri ve yıl boyu 18 derece sabit serinliğiyle benzersiz bir yeraltı dünyasıdır.',
        duration: '2 Saat',
        bestTime: 'Gün Boyu',
        highlight: 'Soğan sarkıtları galerisi ve mağara içi yürüyüş iskeleleri.',
      },
      {
        id: 'tokat-tashan',
        name: 'Taşhan (Voyvoda Hanı)',
        category: 'Osmanlı Hanı',
        district: 'Merkez',
        description:
          '1631 yılında inşa edilen iki katlı görkemli taş kervansaray, günümüzde bakırcılık, yazmacılık atölyeleri ve taş avlusundaki çay ocaklarıyla yaşayan bir kültür merkezidir.',
        duration: '1.5 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Tokat tahta baskı yazma atölyeleri ve avlu kahvesi.',
      },
      {
        id: 'tokat-gok-medrese',
        name: 'Gök Medrese ve Sulusokak',
        category: 'Selçuklu Mirası',
        district: 'Merkez',
        description:
          '1277 yılında Pervane Muineddin Süleyman tarafından yaptırılan turkuaz çinili Selçuklu medresesi ve çevresindeki tarihi hamam-cami aksı dokuz asırlık geçmişi gözler önüne serer.',
        duration: '1.5 Saat',
        bestTime: 'Sabah',
        highlight: 'Turkuaz çini süslemeler ve Arastalı Bedesten.',
      },
      {
        id: 'tokat-kalesi',
        name: 'Tokat Kalesi',
        category: 'Tarihi Kale',
        district: 'Merkez',
        description:
          'Sarp bir kaya kütlesi üzerine kurulu kale, keskin burçları ve kentin kırmızı kiremitli tarihi mahallelerine hakim manzarasıyla şehrin odak noktasıdır.',
        duration: '1 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Kaya merdivenleri ve Sulusokak panoraması.',
      },
      {
        id: 'tokat-kaz-golu',
        name: 'Kaz Gölü Yaban Hayatı Geliştirme Sahası',
        category: 'Doğa & Kuş',
        district: 'Pazar',
        description:
          'Ballıca Mağarası yolu üzerindeki bu sulak alan, sazlıkları ve göçmen kuş türleriyle doğa gözlemcileri için sessiz bir mola yeridir.',
        duration: '1 Saat',
        bestTime: 'Sabah Erken',
        highlight: 'Ahşap gözlem kulesi ve sazlık manzarası.',
      },
    ],
    travelTip:
      'Taşhan içinde geleneksel ıhlamur ağacı kalıplarıyla el baskısı Tokat yazması yapan ustaların tezgahlarını ziyaret etmeyi unutmayın.',
  },
  {
    id: 'kastamonu',
    name: 'Kastamonu',
    plateCode: '37',
    subRegion: 'Batı Karadeniz',
    tagline: 'Derin kanyonlar, Ilgaz çamları ve taş fırın etli ekmeği',
    coordinates: '41°22′K 33°46′D',
    bestSeason: 'Mayıs – Ekim',
    elevationProfile: '0 – 2.587 m (Ilgaz)',
    summary:
      'Batı Karadeniz’in tarihi konakları, ahşap çivisiz camileri ve Küre Dağları’ndaki devasa kanyonlarıyla ünlenen Kastamonu; siyez bulguru, Taşköprü sarımsağı ve pastırmasıyla Anadolu mutfağının en köklü merkezlerinden biridir.',
    culinaryCharacter: 'Siyez buğdayı ürünleri, Daday etli ekmeği, banduma ve çekme helva.',
    signatureDish: 'Kastamonu Etli Ekmeği & Banduma',
    topLandmark: 'Valla Kanyonu & Ilgaz Dağları',
    motif: 'canyon',
    yemekler: [
      {
        id: 'kastamonu-etli-ekmek',
        name: 'Kastamonu Etli Ekmeği',
        category: 'Fırın',
        timing: 'Öğle & Akşam',
        description:
          'Daday ve merkez usulünde incecik açılan yuvarlak hamurun yarısına kıyma, soğan ve karabiber harcı yayılıp diğer yarısının üzerine kapatılması ve sacda veya taş fırında pişirilmesiyle hazırlanır.',
        ingredients: ['İnce açılmış hamur', 'Satır kıyma', 'Kuru soğan', 'Tereyağı'],
        servingNote: 'Sıcakken üzerine tereyağı sürülür ve ayran eşliğinde yenir.',
      },
      {
        id: 'kastamonu-banduma',
        name: 'Banduma (Islama)',
        category: 'Ana Yemek',
        timing: 'Akşam',
        description:
          'İnce açılıp sacda kurutulan köy yufkalarının rulo yapılıp kesildikten sonra hindi veya köy tavuğu suyuna bandırılması ve üzerine bol ceviz, didiklenmiş hindi eti ve kızgın tereyağı dökülmesiyle hazırlanır.',
        ingredients: ['Sac yufkası', 'Hindi eti ve suyu', 'Ceviz içi', 'Tereyağı'],
        servingNote: 'Kastamonu’nun kış ve misafir sofralarının en prestijli yemeğidir.',
      },
      {
        id: 'kastamonu-pastirmali-ekmek',
        name: 'Pastırmalı Ekmek',
        category: 'Fırın',
        timing: 'Gün Boyu',
        description:
          'Taşköprü sarımsağı ile çemenlenen Kastamonu pastırmasının incecik doğranıp maya hamurunun içine yerleştirilmesi ve fırınlanmasıyla ortaya çıkan aromatik bir hamur işidir.',
        ingredients: ['Kastamonu pastırması', 'Mayalı hamur', 'Tereyağı'],
        servingNote: 'Dilimlenerek sıcak servis edilir.',
      },
      {
        id: 'kastamonu-siyez-pilavi',
        name: 'Siyez Bulgur Pilavı',
        category: 'Yöresel',
        timing: 'Öğle & Akşam',
        description:
          'Genetiği 10 bin yıldır değişmemiş ata tohumu siyez buğdayından taş değirmende öğütülen bulgurun kemik suyu, soğan ve köy tereyağıyla pişirilmesiyle hazırlanır.',
        ingredients: ['Siyez bulguru', 'Et suyu', 'Kuru soğan', 'Tereyağı'],
        servingNote: 'Yanında turşu ve ev yoğurdu ile servis edilir.',
      },
      {
        id: 'kastamonu-cekme-helva',
        name: 'Kastamonu Çekme Helvası',
        category: 'Tatlı',
        timing: 'Gün Boyu',
        description:
          'Şeker ağdası ile tereyağında kavrulmuş unun büyük ustalıkla saatlerce çekilip tel tel dokuya dönüştürülmesiyle yapılan ağızda dağılan geleneksel tatlıdır.',
        ingredients: ['Kavrulmuş un', 'Tereyağı', 'Şeker', 'Antep fıstığı / sade'],
        servingNote: 'Türk kahvesinin yanında ikramlık olarak sunulur.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'kastamonu-valla',
        name: 'Valla Kanyonu ve Horma Kanyonu',
        category: 'Kanyon',
        district: 'Pınarbaşı',
        description:
          'Küre Dağları Milli Parkı içindeki Valla Kanyonu 800-1.200 metreye ulaşan duvarlarıyla dünyanın en derin kanyonlarındandır; Horma Kanyonu ise kayalara çakılı 3 km’lik ahşap platformuyla yürüyüşçülere Ilıca Şelalesi’ne kadar güvenli geçiş sağlar.',
        duration: 'Yarım Gün',
        bestTime: 'Mayıs – Ekim',
        highlight: 'Horma Kanyonu ahşap yürüyüş yolu ve Valla seyir terası.',
      },
      {
        id: 'kastamonu-ilgaz',
        name: 'Ilgaz Dağı Milli Parkı',
        category: 'Dağ & Orman',
        district: 'Merkez – Tosya Sınırı',
        description:
          'Göknar ve sarıçam ormanlarıyla kaplı Ilgaz, yazın serin yayla yürüyüşleri ve sonbahar renkleri, kışın ise kayak imkanlarıyla dört mevsim cazibe merkezidir.',
        duration: 'Tam Gün',
        bestTime: 'Dört Mevsim',
        highlight: 'Orman içi patikalar ve yüksek zirve havası.',
      },
      {
        id: 'kastamonu-kasaba-mahmutbey',
        name: 'Kasaba Köyü Mahmut Bey Camii',
        category: 'UNESCO Mirası',
        district: 'Kasaba Köyü',
        description:
          '1366 yılında Candaroğulları döneminde tek bir metal çivi kullanılmadan bindirme tekniğiyle yapılan ve kök boya ahşap süslemeleri bugüne ulaşan UNESCO Dünya Mirası eseridir.',
        duration: '45 Dakika',
        bestTime: 'Sabah',
        highlight: 'Orta Asya tarzı ahşap tavan kalemişi süslemeleri.',
      },
      {
        id: 'kastamonu-nasrullah',
        name: 'Nasrullah Meydanı ve Kastamonu Kalesi',
        category: 'Tarihi Merkez',
        district: 'Merkez',
        description:
          '1506 tarihli Nasrullah Camii, şadırvanı, Münire Medresesi El Sanatları Çarşısı ve şehre tepeden bakan kale burçlarıyla Kastamonu kent dokusunun kalbidir.',
        duration: '2 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: 'Şadırvan avlusu ve tarihi ahşap saat kulesi.',
      },
      {
        id: 'kastamonu-gideros',
        name: 'Gideros Koyu',
        category: 'Kıyı & Koy',
        district: 'Cide',
        description:
          'Cide kıyısında çam ormanlarının çevrelediği kapalı bir çanak görünümündeki Gideros, sakin suyu ve yeşil-mavi uyumuyla Batı Karadeniz’in saklı cennetidir.',
        duration: '2 Saat',
        bestTime: 'Haziran – Eylül',
        highlight: 'Koy kenarında taze balık ve sessiz doğa.',
      },
    ],
    travelTip:
      'Pınarbaşı bölgesindeki Horma Kanyonu yürüyüşünün sonunda Ilıca Şelalesi’ne ulaşırsınız; rahat tabanlı yürüyüş ayakkabısı giymeniz önerilir.',
  },
  {
    id: 'bartin',
    name: 'Bartın',
    plateCode: '74',
    subRegion: 'Batı Karadeniz',
    tagline: 'Fatih’in “Çeşm-i Cihan” dediği Amasra ve 80 milyon yıllık lav sütunları',
    coordinates: '41°38′K 32°20′D',
    bestSeason: 'Mayıs – Eylül',
    elevationProfile: '0 – 1.650 m',
    summary:
      'İçinden gemilerin geçebildiği tek akarsu olan Bartın Çayı ve Fatih Sultan Mehmet’in göz bebeği Amasra yarımadasıyla Batı Karadeniz’in en romantik kıyı durağıdır. Doğal otlarla süslenen meşhur Amasra salatası, taze kalkan balığı ve tarihi Çekiciler Çarşısı ile unutulmaz bir kıyı deneyimi sunar.',
    culinaryCharacter: '30’a yakın mevsim otuyla hazırlanan Amasra salatası, taze deniz balıkları ve pumpum çorbası.',
    signatureDish: 'Amasra Salatası & Balık / Pumpum Çorbası',
    topLandmark: 'Amasra Kalesi & Güzelcehisar Lav Sütunları',
    heroImage: amasraSinopCoastImg,
    heroImageAlt: 'Amasra yarımadası taş surları, ahşap evleri ve günbatımında balıkçı limanı',
    heroCaption: 'Levha 04 — Amasra Büyük Liman ve Boztepe surlarının altın saat ışığındaki silueti.',
    motif: 'coast',
    yemekler: [
      {
        id: 'bartin-amasra-salatasi',
        name: 'Amasra Salatası',
        category: 'Salata & Meze',
        timing: 'Öğle & Akşam',
        description:
          'Bahçe ve kırlardan toplanan yirmiden fazla yeşillik, kırmızı turp, havuç, mor lahana ve domatesin adeta bir çiçek buketi gibi incecik doğranıp zeytinyağı ve üzüm sirkesiyle harmanlandığı görsel bir şölendir.',
        ingredients: ['Mevsim yeşillikleri', 'Kırmızı turp & havuç', 'Sızma zeytinyağı', 'Üzüm sirkesi'],
        servingNote: 'Taze fırınlanmış Karadeniz balığının olmazsa olmaz eşlikçisidir.',
      },
      {
        id: 'bartin-tava-baligi',
        name: 'Amasra Tava ve Kalkan Balığı',
        category: 'Deniz Ürünü',
        timing: 'Akşam',
        description:
          'Mevsimine göre mezgit, barbun, istavrit veya kalkan balığının mısır unuyla hafifçe kaplanıp kızartıldığı kıyı lokantası klasiğidir.',
        ingredients: ['Taze Karadeniz balığı', 'Mısır unu', 'Limon', 'Roka'],
        servingNote: 'Büyük Liman’a bakan masalarda Amasra salatasıyla birlikte servis edilir.',
      },
      {
        id: 'bartin-pumpum',
        name: 'Pumpum Çorbası',
        category: 'Çorba',
        timing: 'Gün Boyu',
        description:
          'Kavrulmuş mısır ununun et suyu veya suyla pürüzsüz kıvamda pişirilip içine kavurma veya tereyağında kızartılmış ekmek kıtırları eklendiği besleyici Bartın çorbasıdır.',
        ingredients: ['Mısır unu', 'Et suyu', 'Tereyağı', 'Küp ekmek kıtırı'],
        servingNote: 'Üzerine tereyağında pul biber gezdirilerek sıcak içilir.',
      },
      {
        id: 'bartin-pirincli-manti',
        name: 'Pirinçli Bartın Mantısı',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Klasik kıymalı mantıdan farklı olarak iç harcında baharatlı kavrulmuş pirinç veya soğanlı kıyma-pirinç karışımı kullanılan, sarımsaklı yoğurt ve kırmızı biber yağıyla sunulan yöresel mantıdır.',
        ingredients: ['El açması hamur', 'Pirinç & soğan harcı', 'Sarımsaklı yoğurt', 'Tereyağı'],
        servingNote: 'Geniş porsiyonlarda sıcak servis edilir.',
      },
      {
        id: 'bartin-balli-yogurt',
        name: 'Manda Yoğurtlu Bal ve Ceviz',
        category: 'Tatlı',
        timing: 'Akşam',
        description:
          'Bartın köylerinden gelen yoğun kıvamlı manda yoğurdunun üzerine bölge kestane balı ve iri çekilmiş ceviz eklenerek balık ziyafetinin sonunda sunulan sade tatlıdır.',
        ingredients: ['Manda yoğurdu', 'Kestane / çiçek balı', 'Ceviz içi'],
        servingNote: 'Soğuk ve taze olarak sunulur.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'bartin-amasra-kalesi',
        name: 'Amasra Kalesi ve Kemere Köprüsü',
        category: 'Tarihi & Kıyı',
        district: 'Amasra',
        description:
          'Roma ve Bizans döneminden kalma surları, Küçük Liman’ı Boztepe’ye bağlayan tarihi taş Kemere Köprüsü ve Ağlayan Ağaç seyir terasıyla Batı Karadeniz’in en zarif manzarasıdır.',
        duration: '2.5 Saat',
        bestTime: 'Gün Batımı',
        highlight: 'Kemere Köprüsü’nden Boztepe’ye çıkış ve Ağlayan Ağaç çay bahçesi.',
      },
      {
        id: 'bartin-guzelcehisar',
        name: 'Güzelcehisar Lav Sütunları',
        category: 'Jeolojik Miras',
        district: 'Merkez Sahili',
        description:
          '80 milyon yıl önce volkanik lavların deniz kenarında soğuyup kristalleşmesiyle oluşan altıgen bazalt sütunları ve ahşap sahil yürüyüş iskelesi doğa harikasıdır.',
        duration: '1.5 Saat',
        bestTime: 'Öğleden Sonra',
        highlight: '850 metrelik ahşap iskele ve dev bazalt sütun duvarı.',
      },
      {
        id: 'bartin-inkumu',
        name: 'İnkumu Plajı',
        category: 'Sahil',
        district: 'Merkez',
        description:
          'Yemyeşil yamaçların doğrudan 3 kilometrelik ince kumlu sahille buluştuğu İnkumu, yaz aylarında denize girmek ve kumsalda yürümek için ideal bir koydur.',
        duration: 'Yarım Gün',
        bestTime: 'Haziran – Ağustos',
        highlight: 'Kumsal yürüyüşü ve seyir tepesi görünümü.',
      },
      {
        id: 'bartin-cekiciler',
        name: 'Tarihi Çekiciler Çarşısı',
        category: 'El Sanatları',
        district: 'Amasra',
        description:
          '17. yüzyıldan bu yana ıhlamur, şimşir ve ceviz ağaçlarından el işçiliğiyle kaşık, havan ve oyma ahşap ürünlerin üretildiği tarihi sokak çarşısıdır.',
        duration: '1 Saat',
        bestTime: 'Gün Boyu',
        highlight: 'Şimşir kaşık ve el oyması mutfak gereçleri atölyeleri.',
      },
      {
        id: 'bartin-uluyayla',
        name: 'Küre Dağları ve Ulukaya Şelalesi',
        category: 'Doğa & Kanyon',
        district: 'Ulus',
        description:
          'Büyük kayalık bir oyuğun içinden fışkırarak 25 metre yükseklikten dökülen Ulukaya Şelalesi ve çevresindeki kanyon yürüyüş yolu doğa kaçamağı sunar.',
        duration: '2 Saat',
        bestTime: 'İlkbahar – Yaz',
        highlight: 'Kaya içinden çıkan berrak şelale kaynağı.',
      },
    ],
    travelTip:
      'Amasra’da hafta sonu kalabalığından kaçmak için aracınızı girişteki otoparkta bırakıp tüm yarımadayı yürüyerek keşfedebilirsiniz.',
  },
  {
    id: 'bolu',
    name: 'Bolu',
    plateCode: '14',
    subRegion: 'Batı Karadeniz',
    tagline: 'Yedigöller’in sonbahar masalı ve Osmanlı’dan gelen Mengen aşçılık geleneği',
    coordinates: '40°44′K 31°36′D',
    bestSeason: 'Nisan – Kasım',
    elevationProfile: '725 – 2.400 m (Köroğlu)',
    summary:
      'Batı Karadeniz’in orman denizi Bolu, Yedigöller, Abant ve Gölcük gibi göl tabiat parklarının yanı sıra asırlardır Türkiye’nin en usta aşçılarını yetiştiren Mengen ilçesiyle gastronomi başkentlerinden biridir. Mudurnu ve Göynük’ün ahşap konakları ise kente dingin bir tarih katar.',
    culinaryCharacter: 'Mengen aşçılık geleneği, orman mantarları, Abant kebabı, kedi batmaz ve fındıklı Bolu çikolatası.',
    signatureDish: 'Mengen Pilavı & Abant Kebabı',
    topLandmark: 'Yedigöller & Abant Gölü',
    motif: 'mountain',
    yemekler: [
      {
        id: 'bolu-mengen-pilavi',
        name: 'Mengen Pilavı',
        category: 'Ana Yemek',
        timing: 'Öğle & Akşam',
        description:
          'Aşçılar diyarı Mengen’in imza yemeği olan bu pilavda pirinç; kuzu kuşbaşı, yöre mantarı, ceviz içi, domates ve taze dereotuyla harmanlanıp tereyağında demlendirilir.',
        ingredients: ['Pirinç', 'Kuzu eti', 'Orman mantarı', 'Ceviz & dereotu'],
        servingNote: 'Kalıpta ters çevrilip sıcak servis edilir; her kaşıkta ayrı bir aroma sunar.',
      },
      {
        id: 'bolu-abant-kebabi',
        name: 'Abant Kebabı',
        category: 'Ana Yemek',
        timing: 'Akşam',
        description:
          'Közlenmiş bütün patlıcanın içinin kuzu veya dana kuşbaşı, mantar, biber ve salçalı sosla doldurulup üzerine kaşar peyniri eklenerek fırınlandığı özel bir Bolu restoran klasiğidir.',
        ingredients: ['Kemer patlıcan', 'Kuşbaşı et', 'Mantar', 'Kaşar peyniri'],
        servingNote: 'Yanında pirinç pilavı ve yoğurtla sunulur.',
      },
      {
        id: 'bolu-kedi-batmaz',
        name: 'Kedi Batmaz',
        category: 'Yöresel',
        timing: 'Öğle & Akşam',
        description:
          'Mısır unu ve beyaz un karışımının kaynar suda yoğun hamur kıvamında pişirilip kaşıkla lokmalar halinde tepsiye dizilmesi, üzerine ise keş peyniri, ceviz ve kızgın tereyağı dökülmesiyle yapılan geleneksel yemektir.',
        ingredients: ['Mısır unu', 'Keş peyniri', 'Ceviz içi', 'Tereyağı'],
        servingNote: 'İsteğe göre pekmezle tatlı versiyonu da hazırlanır.',
      },
      {
        id: 'bolu-kizilcik-tarhanasi',
        name: 'Kızılcık Tarhanası Çorbası',
        category: 'Çorba',
        timing: 'Sonbahar – Kış',
        description:
          'Ormanlardan toplanan taze kızılcık meyvesinin un ve tuzla yoğrulup kurutulmasıyla yapılan pembe renkli ekşili tarhana, sarımsaklı tereyağıyla pişirilir.',
        ingredients: ['Kızılcık tarhanası', 'Sarımsak', 'Tereyağı', 'Nane'],
        servingNote: 'Soğuk havalarda şifa kaynağı olarak sıcak içilir.',
      },
      {
        id: 'bolu-patatesli-ekmek',
        name: 'Patatesli Bolu Köy Ekmeği',
        category: 'Fırın',
        timing: 'Gün Boyu',
        description:
          'Haşlanıp ezilmiş patatesin ekşi maya hamuruna katılmasıyla yapılan bu büyük somun ekmek, günlerce bayatlamayan nemli dokusu ve çıtır kabuğuyla ünlüdür.',
        ingredients: ['Haşlanmış patates', 'Buğday unu', 'Ekşi maya', 'Tuz'],
        servingNote: 'Köy tereyağı ve Bolu balıyla kahvaltıların yıldızıdır.',
      },
    ],
    gezilecekYerler: [
      {
        id: 'bolu-yedigoller',
        name: 'Yedigöller Milli Parkı',
        category: 'Milli Park',
        district: 'Merkez Kuzeyi',
        description:
          'Heyelan sonucu oluşmuş Büyükgöl, Seringöl, Deringöl, Nazlıgöl, Küçükgöl, İncegöl ve Sazlıgöl’ü barındıran vadi, kayın ve meşe ormanlarıyla özellikle Ekim-Kasım’da Türkiye’nin en güzel sonbahar rotasıdır.',
        duration: 'Tam Gün',
        bestTime: 'Ekim – Kasım & İlkbahar',
        highlight: 'Kapankaya Seyir Terası ve Şelale – Dilek Çeşmesi parkuru.',
      },
      {
        id: 'bolu-abant',
        name: 'Abant Gölü Tabiat Parkı',
        category: 'Göl & Doğa',
        district: 'Mudurnu Yolu',
        description:
          '1.328 metre yükseklikte çam ve köknar ağaçlarıyla çevrili krater/set gölü çevresindeki 7 km’lik yürüyüş ve bisiklet yolu her mevsim dingin bir doğa molası verir.',
        duration: 'Yarım Gün',
        bestTime: 'Dört Mevsim',
        highlight: 'Göl çevresi yürüyüşü ve nilüferlerin açtığı yaz kıyıları.',
      },
      {
        id: 'bolu-golcuk',
        name: 'Gölcük Tabiat Parkı',
        category: 'Göl & Orman',
        district: 'Merkez Güneyi',
        description:
          'Çam ormanlarının tam ortasındaki suni göl ve kıyısındaki sevimli ahşap devlet konukevinin suya vuran aksı, Bolu’nun en ikonik fotoğraf karesidir.',
        duration: '2 Saat',
        bestTime: 'Sabah Erken',
        highlight: 'Ahşap ev yansıması ve göl çevresi düz yürüyüş parkuru.',
      },
      {
        id: 'bolu-mudurnu',
        name: 'Mudurnu Tarihi Çarşısı ve Konakları',
        category: 'Sivil Mimari',
        district: 'Mudurnu',
        description:
          'Ahilik geleneğinin hala esnaf duasıyla yaşatıldığı Sakin Şehir Mudurnu, Armutçular Konağı ve Yıldırım Bayezid Camii ile bozulmamış bir Osmanlı kasabasıdır.',
        duration: '2.5 Saat',
        bestTime: 'Cuma Sabahı veya Hafta Sonu',
        highlight: 'Tarihi saat kulesi ve ahşap konak sokakları.',
      },
      {
        id: 'bolu-goynuk',
        name: 'Göynük ve Zafer Kulesi',
        category: 'Tarihi Kasaba',
        district: 'Göynük',
        description:
          'Akşemseddin Türbesi, Gazi Süleyman Paşa Camii ve vadiye hakim tepedeki ahşap Zafer Kulesi ile Göynük, sakin atmosferiyle öne çıkar.',
        duration: '2 Saat',
        bestTime: 'İlkbahar – Sonbahar',
        highlight: 'Zafer Kulesi’nden kırmızı kiremitli tarihi ev panoraması.',
      },
    ],
    travelTip:
      'Yedigöller’e sonbahar hafta sonlarında sabah 09:00’dan önce giriş yaparsanız fotoğraf çekimi ve park yeri konusunda çok daha rahat edersiniz.',
  },
];
