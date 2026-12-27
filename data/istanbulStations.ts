/**
 * Static offline lookup for Istanbul public transport lines and confirmed İBB
 * municipal toilet availability, cross-referenced with the İBB Open Data Portal
 * ("Şehir Tuvaletleri Veri Seti").
 */

export interface TransitLineStation {
  name: string;
  available: boolean;
  ibbRecordName?: string;
  hasBabyCare?: boolean;
}

export interface TransitLineInfo {
  code: string;
  label: string;
  stations: TransitLineStation[];
}

export const ISTANBUL_TRANSIT_LINES: TransitLineInfo[] = [
  {
    code: 'M1',
    label: 'M1 Yenikapı – Atatürk Havalimanı / Kirazlı',
    stations: [
      { name: 'Yenikapı', available: true, ibbRecordName: 'Yenikapı Marmaray Metro İstasyonu', hasBabyCare: true },
      { name: 'Aksaray', available: true, ibbRecordName: 'Aksaray Metro İstasyonu ve Çevresi', hasBabyCare: false },
      { name: 'Emniyet – Fatih', available: false },
      { name: 'Topkapı – Ulubatlı', available: false },
      { name: 'Bayrampaşa – Maltepe', available: false },
      { name: 'Otogar (15 Temmuz)', available: true, ibbRecordName: '15 Temmuz Demokrasi Otogarı', hasBabyCare: true },
      { name: 'Zeytinburnu', available: false },
      { name: 'Bakırköy – İncirli', available: false },
      { name: 'Yenibosna', available: true, ibbRecordName: 'İETT Yenibosna Hareket Amirliği', hasBabyCare: true },
      { name: 'Kirazlı', available: true, ibbRecordName: 'M1 Kirazlı', hasBabyCare: false },
    ],
  },
  {
    code: 'M2',
    label: 'M2 Yenikapı – Hacıosman',
    stations: [
      { name: 'Yenikapı', available: true, ibbRecordName: 'Yenikapı Marmaray Metro İstasyonu', hasBabyCare: true },
      { name: 'Vezneciler', available: false },
      { name: 'Haliç', available: false },
      { name: 'Şişhane', available: false },
      { name: 'Taksim', available: true, ibbRecordName: 'M2 Taksim', hasBabyCare: true },
      { name: 'Osmanbey', available: true, ibbRecordName: 'M2 Osmanbey', hasBabyCare: true },
      { name: 'Şişli – Mecidiyeköy', available: true, ibbRecordName: 'Mecidiyeköy Meydan', hasBabyCare: true },
      { name: 'Gayrettepe', available: true, ibbRecordName: 'M2 Gayrettepe', hasBabyCare: false },
      { name: 'Levent', available: true, ibbRecordName: 'M2 Levent', hasBabyCare: false },
      { name: '4. Levent', available: true, ibbRecordName: 'M2 4. Levent', hasBabyCare: true },
      { name: 'Hacıosman', available: true, ibbRecordName: 'M2 Hacıosman', hasBabyCare: false },
    ],
  },
  {
    code: 'M3',
    label: 'M3 Bakırköy – Kayaşehir Merkez',
    stations: [
      { name: 'Kirazlı', available: true, ibbRecordName: 'M1 Kirazlı', hasBabyCare: false },
      { name: 'Yenimahalle', available: true, ibbRecordName: 'M3 Yenimahalle', hasBabyCare: false },
      { name: 'Mahmutbey', available: true, ibbRecordName: 'M3 Mahmutbey', hasBabyCare: false },
      { name: 'İSTOÇ', available: true, ibbRecordName: 'M3 İSTOÇ', hasBabyCare: false },
      { name: 'İkitelli Sanayi', available: true, ibbRecordName: 'M3 İkitelli Sanayi', hasBabyCare: false },
      { name: 'Turgut Özal', available: true, ibbRecordName: 'M3 Turgut Özal', hasBabyCare: false },
      { name: 'Siteler', available: true, ibbRecordName: 'M3 Siteler', hasBabyCare: false },
      { name: 'Başak Konutları', available: true, ibbRecordName: 'M3 Başak Konutları', hasBabyCare: false },
      { name: 'Başakşehir Metrokent', available: true, ibbRecordName: 'M3 Başakşehir Metrokent', hasBabyCare: false },
      { name: 'Onurkent', available: true, ibbRecordName: 'M3 Onurkent', hasBabyCare: true },
      { name: 'Şehir Hastanesi', available: true, ibbRecordName: 'M3 Şehir Hastanesi', hasBabyCare: true },
      { name: 'Olimpiyat', available: true, ibbRecordName: 'M3 Olimpiyat', hasBabyCare: false },
    ],
  },
  {
    code: 'M4',
    label: 'M4 Kadıköy – Sabiha Gökçen Havalimanı',
    stations: [
      { name: 'Kadıköy', available: true, ibbRecordName: 'M4 Kadıköy', hasBabyCare: true },
      { name: 'Ayrılık Çeşmesi', available: true, ibbRecordName: 'M4 Ayrılık Çeşmesi', hasBabyCare: true },
      { name: 'Acıbadem', available: true, ibbRecordName: 'M4 Acıbadem', hasBabyCare: true },
      { name: 'Ünalan', available: true, ibbRecordName: 'M4 Ünalan', hasBabyCare: true },
      { name: 'Göztepe', available: true, ibbRecordName: 'M4 Göztepe', hasBabyCare: true },
      { name: 'Yenisahra', available: true, ibbRecordName: 'M4 Yenisahra', hasBabyCare: true },
      { name: 'Kozyatağı', available: true, ibbRecordName: 'M4 Kozyatağı', hasBabyCare: true },
      { name: 'Bostancı', available: true, ibbRecordName: 'M4 Bostancı', hasBabyCare: true },
      { name: 'Küçükyalı', available: true, ibbRecordName: 'M4 Küçükyalı', hasBabyCare: true },
      { name: 'Maltepe', available: true, ibbRecordName: 'M4 Maltepe', hasBabyCare: true },
      { name: 'Huzurevi', available: true, ibbRecordName: 'M4 Huzurevi', hasBabyCare: true },
      { name: 'Gülsuyu', available: true, ibbRecordName: 'M4 Gülsuyu', hasBabyCare: true },
      { name: 'Esenkent', available: true, ibbRecordName: 'M4 Esenkent', hasBabyCare: true },
      { name: 'Hastane – Adliye', available: true, ibbRecordName: 'M4 Hastane / M4 Adliye', hasBabyCare: true },
      { name: 'Soğanlık', available: true, ibbRecordName: 'M4 Soğanlık', hasBabyCare: true },
      { name: 'Kartal', available: true, ibbRecordName: 'M4 Kartal', hasBabyCare: true },
      { name: 'Yakacık', available: true, ibbRecordName: 'M4 Yakacık', hasBabyCare: true },
      { name: 'Pendik', available: true, ibbRecordName: 'M4 Pendik', hasBabyCare: true },
      { name: 'Tavşantepe', available: true, ibbRecordName: 'M4 Tavşantepe', hasBabyCare: true },
      { name: 'Fevzi Çakmak – Hastane', available: true, ibbRecordName: 'M4 Fevzi Çakmak - Hastane', hasBabyCare: false },
      { name: 'Yayalar – Şeyhli', available: true, ibbRecordName: 'M4 Yayalar - Şeyhli', hasBabyCare: false },
      { name: 'Kurtköy', available: true, ibbRecordName: 'M4 Kurtköy', hasBabyCare: false },
      { name: 'Sabiha Gökçen Havalimanı', available: true, ibbRecordName: 'M4 Sabiha Gökçen', hasBabyCare: false },
    ],
  },
  {
    code: 'M5',
    label: 'M5 Üsküdar – Samandıra Merkez',
    stations: [
      { name: 'Üsküdar', available: true, ibbRecordName: 'M5 Üsküdar', hasBabyCare: true },
      { name: 'Fıstıkağacı', available: true, ibbRecordName: 'M5 Fıstıkağacı', hasBabyCare: true },
      { name: 'Bağlarbaşı', available: true, ibbRecordName: 'M5 Bağlarbaşı', hasBabyCare: true },
      { name: 'Altunizade', available: true, ibbRecordName: 'M5 Altunizade', hasBabyCare: true },
      { name: 'Ümraniye', available: true, ibbRecordName: 'M5 Ümraniye', hasBabyCare: true },
      { name: 'Çarşı', available: true, ibbRecordName: 'M5 Ümraniye Çarşı', hasBabyCare: true },
      { name: 'Ihlamurkuyu', available: true, ibbRecordName: 'M5 Ihlamur Kuyu', hasBabyCare: true },
      { name: 'Altınşehir', available: true, ibbRecordName: 'M5 Altınşehir', hasBabyCare: true },
      { name: 'Dudullu', available: true, ibbRecordName: 'M5 Dudullu', hasBabyCare: true },
      { name: 'Necip Fazıl', available: true, ibbRecordName: 'M5 Necip Fazıl', hasBabyCare: true },
      { name: 'Çekmeköy', available: true, ibbRecordName: 'M5 Çekmeköy', hasBabyCare: true },
      { name: 'Meclis', available: true, ibbRecordName: 'M5 Meclis', hasBabyCare: true },
      { name: 'Sarıgazi', available: true, ibbRecordName: 'M5 Sarıgazi', hasBabyCare: true },
      { name: 'Sancaktepe', available: true, ibbRecordName: 'M5 Sancaktepe', hasBabyCare: true },
      { name: 'Samandıra Merkez', available: true, ibbRecordName: 'M5 Samandıra', hasBabyCare: true },
    ],
  },
  {
    code: 'M7',
    label: 'M7 Yıldız – Mahmutbey',
    stations: [
      { name: 'Mecidiyeköy', available: true, ibbRecordName: 'M7 Mecidiyeköy Doğu / Batı', hasBabyCare: true },
      { name: 'Çağlayan', available: true, ibbRecordName: 'M7 Çağlayan Batı', hasBabyCare: true },
      { name: 'Nurtepe', available: true, ibbRecordName: 'M7 Nurtepe Batı', hasBabyCare: true },
      { name: 'Alibeyköy', available: true, ibbRecordName: 'M7 Alibeyköy Batı', hasBabyCare: true },
      { name: 'Çırçır', available: true, ibbRecordName: 'M7 Çırçır Doğu', hasBabyCare: true },
      { name: 'Veysel Karani – Akşemsettin', available: true, ibbRecordName: 'M7 Veysel Karani Batı', hasBabyCare: true },
      { name: 'Yeşilpınar', available: true, ibbRecordName: 'M7 Yeşilpınar', hasBabyCare: true },
      { name: 'Kazım Karabekir', available: true, ibbRecordName: 'M7 Kazım Karabekir', hasBabyCare: true },
      { name: 'Yenimahalle', available: true, ibbRecordName: 'M7 Yenimahalle', hasBabyCare: true },
      { name: 'Karadeniz Mahallesi', available: true, ibbRecordName: 'M7 Karadeniz Mahallesi Doğu', hasBabyCare: true },
      { name: 'Tekstilkent – Giyimkent', available: true, ibbRecordName: 'M7 Tekstilkent', hasBabyCare: true },
      { name: 'Oruç Reis', available: true, ibbRecordName: 'M7 Oruç Reis Doğu / Batı', hasBabyCare: true },
      { name: 'Göztepe Mahallesi', available: true, ibbRecordName: 'M7 Göztepe', hasBabyCare: true },
      { name: 'Mahmutbey', available: true, ibbRecordName: 'M7 Mahmutbey', hasBabyCare: true },
    ],
  },
  {
    code: 'M8',
    label: 'M8 Bostancı – Parseller',
    stations: [
      { name: 'Bostancı', available: true, ibbRecordName: 'M8 Bostancı', hasBabyCare: true },
      { name: 'Emin Ali Paşa', available: true, ibbRecordName: 'M8 Emin Ali Paşa', hasBabyCare: true },
      { name: 'Ayşekadın', available: true, ibbRecordName: 'M8 Ayşekadın', hasBabyCare: true },
      { name: 'Kozyatağı', available: false },
      { name: 'Küçükbakkalköy', available: true, ibbRecordName: 'M8 Küçükbakkalköy', hasBabyCare: true },
      { name: 'İçerenköy', available: true, ibbRecordName: 'M8 İçerenköy', hasBabyCare: true },
      { name: 'Kayışdağı', available: true, ibbRecordName: 'M8 Kayışdağı', hasBabyCare: true },
      { name: 'Mevlana', available: true, ibbRecordName: 'M8 Mevlana', hasBabyCare: true },
      { name: 'İMES', available: true, ibbRecordName: 'M8 İMES', hasBabyCare: true },
      { name: 'MODOKO – KEYAP', available: false },
      { name: 'Huzur', available: true, ibbRecordName: 'M8 Huzur', hasBabyCare: true },
      { name: 'Parseller', available: true, ibbRecordName: 'M8 Parseller', hasBabyCare: true },
    ],
  },
  {
    code: 'T1',
    label: 'T1 Kabataş – Bağcılar Tram',
    stations: [
      { name: 'Kabataş', available: true, ibbRecordName: 'Kabataş Transfer Merkezi', hasBabyCare: true },
      { name: 'Karaköy', available: true, ibbRecordName: 'Karaköy Yer Altı Geçidi', hasBabyCare: false },
      { name: 'Eminönü', available: true, ibbRecordName: 'Galata Köprüsü Eminönü', hasBabyCare: false },
      { name: 'Sirkeci', available: true, ibbRecordName: 'Marmaray Sirkeci', hasBabyCare: true },
      { name: 'Sultanahmet', available: false },
      { name: 'Beyazıt – Kapalıçarşı', available: false },
      { name: 'Aksaray', available: true, ibbRecordName: 'Aksaray Metro İstasyonu ve Çevresi', hasBabyCare: false },
      { name: 'Topkapı', available: false },
      { name: 'Zeytinburnu', available: false },
    ],
  },
  {
    code: 'T4',
    label: 'T4 Topkapı – Mescid-i Selam Tram',
    stations: [
      { name: 'Topkapı', available: false },
      { name: 'Edirnekapı', available: false },
      { name: 'Uluyol – Bereç', available: false },
      { name: 'Kiptaş – Venezia', available: false },
      { name: 'Yenimahalle', available: true, ibbRecordName: 'M7 Yenimahalle', hasBabyCare: true },
      { name: 'Mescid-i Selam', available: false },
    ],
  },
  {
    code: 'Marmaray',
    label: 'Marmaray (Halkalı – Gebze)',
    stations: [
      { name: 'Kazlıçeşme', available: true, ibbRecordName: 'Marmaray Kazlıçeşme', hasBabyCare: true },
      { name: 'Yenikapı', available: true, ibbRecordName: 'Yenikapı Marmaray Metro İstasyonu', hasBabyCare: true },
      { name: 'Sirkeci', available: true, ibbRecordName: 'Marmaray Sirkeci', hasBabyCare: true },
      { name: 'Üsküdar', available: true, ibbRecordName: 'M5 Üsküdar', hasBabyCare: true },
      { name: 'Ayrılık Çeşmesi', available: true, ibbRecordName: 'M4 Ayrılık Çeşmesi', hasBabyCare: true },
      { name: 'Bostancı', available: true, ibbRecordName: 'M8 Bostancı', hasBabyCare: true },
      { name: 'Maltepe', available: false },
      { name: 'Kartal', available: false },
      { name: 'Pendik', available: false },
    ],
  },
];
