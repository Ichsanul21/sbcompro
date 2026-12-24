// Every headline, figure and contact detail on the page lives here.
// Facts are limited to the company's public profile, its 2016 blog and Sep 2023 news coverage.

export const company = {
  name: 'PT Syukur Bersaudara',
  since: 2002,
  tagline: 'Membangun armada, menjaga kepercayaan di laut Nusantara.',
  heroDescription:
    'Kami melayani pembangunan kapal baru, reparasi, docking, dan konversi kapal serta barge untuk kebutuhan maritim domestik maupun internasional.',
  phoneDisplay: '+62 811-5524-456',
  phoneHref: 'tel:+628115524456',
  officeAddress:
    'Jl. Mulawarman No. 23, Pelabuhan, Kec. Samarinda Kota, Samarinda, Kalimantan Timur 75242',
  officeShort: 'Jl. Mulawarman No. 23, Samarinda',
  shipyardAddress:
    'Jl. Olah Bebaya, Kel. Pulau Atas, Kec. Sambutan, Kota Samarinda, Kalimantan Timur 75251',
  mapsOffice:
    'https://www.google.com/maps/place/PT.+Syukur+Bersaudara/@-0.5028313,117.0824076,13z/data=!4m10!1m2!2m1!1ssyukur+bersaudara!3m6!1s0x2df67f2d78b2d207:0xb69a112b4b299bff!8m2!3d-0.5028313!4d117.1524454!15sChFzeXVrdXIgYmVyc2F1ZGFyYZIBEGNvcnBvcmF0ZV9vZmZpY2XgAQA!16s%2Fg%2F11g_zd7ym8?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  mapsShipyard:
    'https://www.google.com/maps/place/PT+Syukur+Bersaudara+Shipyard/@-0.5552025,117.2042087,17z/data=!4m14!1m7!3m6!1s0x2df42aee8319eb21:0x3188756d8ecb1537!2sPT+Syukur+Bersaudara+Shipyard!8m2!3d-0.5552025!4d117.2042087!16s%2Fg%2F11f4qkpv4_!3m5!1s0x2df42aee8319eb21:0x3188756d8ecb1537!8m2!3d-0.5552025!4d117.2042087!16s%2Fg%2F11f4qkpv4_?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  linkedin: 'https://www.linkedin.com/company/pt.syukurbersaudara/',
} as const

export const navigation = [
  { label: 'Tentang', href: '#tentang', id: 'tentang' },
  { label: 'Layanan', href: '#layanan', id: 'layanan' },
  { label: 'Kompetensi', href: '#kompetensi', id: 'kompetensi' },
  { label: 'Jaringan', href: '#jaringan', id: 'jaringan' },
  { label: 'Mutu', href: '#mutu', id: 'mutu' },
  { label: 'Kontak', href: '#kontak', id: 'kontak' },
] as const

export const vision = {
  statement:
    'Menjadi salah satu perusahaan industri perkapalan yang tangguh, kompetitif, dan terpercaya dalam menghadapi persaingan global.',
  source: 'Visi resmi PT Syukur Bersaudara',
} as const

export const values = [
  { title: 'Tangguh', en: 'Resilient', icon: 'shield', text: 'Tangguh menghadapi tantangan industri.' },
  { title: 'Kompetitif', en: 'Competitive', icon: 'trend', text: 'Kompetitif di pasar yang terus bergerak.' },
  { title: 'Terpercaya', en: 'Trusted', icon: 'badge', text: 'Menjaga kepercayaan setiap pelanggan.' },
  { title: 'Berdaya Lokal', en: 'Local Empowerment', icon: 'users', text: 'Memberdayakan tenaga kerja lokal.' },
] as const

export const missions = [
  {
    tag: 'Misi 01',
    text: 'Meningkatkan produktivitas galangan yang kompetitif dan terpercaya dalam lingkup industri perkapalan.',
  },
  {
    tag: 'Misi 02',
    text: 'Meningkatkan pendapatan masyarakat yang bergerak di sektor kelautan.',
  },
  {
    tag: 'Misi 03',
    text: 'Mengurangi pengangguran dengan menciptakan lapangan kerja baru.',
  },
  {
    tag: 'Komitmen',
    text: 'Mengutamakan prosedur keselamatan kerja dan standar mutu di setiap pekerjaan galangan.',
  },
] as const

export const overview = {
  intro: [
    'PT Syukur Bersaudara adalah perusahaan industri perkapalan yang bergerak di bidang pembuatan dan perbaikan kapal, barge, serta pengelolaan galangan. Berdiri pada 2002 di bawah naungan PT Bunga Teratai Group, perusahaan dipercaya oleh ratusan pelanggan di sektor maritim.',
    'Kegiatan produksi berlangsung di galangan Jl. Olah Bebaya, Kel. Pulau Atas, Kec. Sambutan, Samarinda, melayani pembangunan kapal baru, perbaikan, docking, konversi, hingga penyesuaian armada sesuai ketentuan inspeksi maritim.',
  ],
  facts: [
    { label: 'Tahun Berdiri', value: '2002', note: 'Lebih dari dua dekade', icon: 'calendar' },
    { label: 'Induk Perusahaan', value: 'Bunga Teratai Group', note: 'PT Bunga Teratai Group', icon: 'building' },
    { label: 'Kantor Pusat', value: 'Samarinda', note: 'Kalimantan Timur', icon: 'pin' },
    { label: 'Lokasi Galangan', value: 'Pulau Atas', note: 'Kec. Sambutan · Jl. Olah Bebaya', icon: 'anchor' },
  ],
  businessLines: ['Pembangunan Kapal', 'Reparasi & Perawatan', 'Docking & Undocking', 'Konversi Kapal'],
} as const

export const history = [
  {
    year: '2002',
    title: 'PT Syukur Bersaudara berdiri',
    text: 'Beroperasi di bawah naungan PT Bunga Teratai Group sebagai perusahaan industri perkapalan di Samarinda, Kalimantan Timur.',
    highlight: true,
  },
  {
    year: '2023',
    title: 'Keel Laying Hull 73, 75 & 78',
    text: 'Peletakan lunas tiga kapal tunda (tugboat) di galangan Jl. Olah Bebaya, dihadiri BKI dan KSOP Samarinda pada 1 September 2023.',
    highlight: false,
  },
  {
    year: '2023',
    title: 'Tonggak produksi unit ke-78',
    text: 'Produksi unit kapal ke-78 sejak galangan berdiri, menandai kesiapan perusahaan memasuki pasar domestik maupun internasional.',
    highlight: false,
  },
  {
    year: 'Kini',
    title: 'Melayani armada Nusantara',
    text: 'Terus melayani pembangunan, perbaikan, docking, dan konversi kapal serta barge bagi pelanggan industri maritim.',
    highlight: false,
  },
] as const

export const services = [
  {
    no: '01',
    tab: 'Pembangunan',
    title: 'Pembangunan Kapal Baru',
    en: 'New Building',
    description:
      'Konstruksi kapal baru (tugboat, barge, dan kapal bantu) sesuai kebutuhan operasional armada.',
    chips: ['Tugboat', 'Barge', 'Kapal Bantu'],
    image: '/images/service-build.webp',
    alt: 'Pekerja merakit blok konstruksi lambung kapal baru di galangan',
  },
  {
    no: '02',
    tab: 'Reparasi',
    title: 'Reparasi & Perawatan Kapal',
    en: 'Repair & Maintenance',
    description:
      'Perbaikan lambung, struktur, dan pekerjaan teknis untuk menjaga armada tetap laik beroperasi.',
    chips: ['Perbaikan Lambung', 'Plat & Struktur', 'Perawatan Rutin'],
    image: '/images/service-repair.webp',
    alt: 'Pekerja melakukan perawatan lambung kapal di galangan',
  },
  {
    no: '03',
    tab: 'Docking',
    title: 'Docking & Undocking',
    en: 'Docking Services',
    description:
      'Proses naik-turun dok untuk inspeksi dan perbaikan menyeluruh di galangan.',
    chips: ['Slipway', 'Airbag', 'Inspeksi'],
    image: '/images/service-docking.webp',
    alt: 'Kapal berlabuh di slipway untuk pekerjaan docking di galangan',
  },
  {
    no: '04',
    tab: 'Konversi',
    title: 'Konversi Kapal & Barge',
    en: 'Vessel Conversion',
    description:
      'Penyesuaian dan modifikasi kapal maupun barge mengikuti kebutuhan operasional dan ketentuan yang berlaku.',
    chips: ['Modifikasi', 'Barge', 'Standar BKI'],
    image: '/images/service-conversion.webp',
    alt: 'Proses konversi kapal dengan crane dan pekerja di galangan',
  },
] as const

export const competencies = [
  {
    tone: 'light',
    label: 'Pengalaman',
    en: 'Experience',
    value: '20+',
    unit: 'tahun',
    points: [
      'Berdiri sejak 2002 di Samarinda',
      'Naungan PT Bunga Teratai Group',
      'Dipercaya ratusan pelanggan',
    ],
  },
  {
    tone: 'navy',
    label: 'Rekam Jejak Produksi',
    en: 'Production Record',
    value: '78',
    unit: 'unit kapal',
    points: [
      'Tonggak produksi hingga September 2023',
      'Keel laying Hull 73, 75 & 78',
      'Kesiapan pasar domestik & internasional',
    ],
  },
  {
    tone: 'maroon',
    label: 'Kapasitas Fasilitas',
    en: 'Facility Capacity',
    value: '365',
    unit: 'ft',
    points: [
      'Area airbag untuk 4 barge',
      'Slipway menampung 3–4 kapal',
      'Ukuran barge hingga 365 kaki',
    ],
  },
] as const

export const achievements = {
  production: {
    title: 'Production Record',
    label: 'Rekam Jejak Produksi',
    rows: [
      { label: 'Produksi hingga 2023', value: '78 unit' },
      { label: 'Keel laying 2023', value: '3 kapal' },
      { label: 'Fokus 2023', value: 'Tugboat' },
    ],
  },
  facility: {
    title: 'Facility Performance',
    label: 'Kinerja Fasilitas',
    rows: [
      { label: 'Kapasitas slipway', value: '3–4 kapal' },
      { label: 'Area airbag', value: '4 barge' },
      { label: 'Ukuran barge', value: '365 ft' },
    ],
  },
  milestones: [
    { year: '2002', title: 'Perusahaan berdiri', note: 'Di bawah PT Bunga Teratai Group' },
    { year: 'Sep 2023', title: 'Keel Laying Hull 73, 75 & 78', note: 'Tiga kapal tunda di galangan' },
    { year: '2023', title: 'Unit produksi ke-78', note: 'Tonggak rekam jejak galangan' },
    { year: 'Kini', title: 'Pasar domestik & internasional', note: 'Siap melayani kebutuhan armada' },
  ],
} as const

export const network = {
  intro:
    'Berbasis di Samarinda, Kalimantan Timur, kami siap melayani kebutuhan armada untuk pasar domestik hingga internasional.',
  // Coordinates follow the crop of public/images/indonesia-map.webp (94–142°E, 11°N–12.5°S).
  nodes: [
    {
      id: 'hub',
      x: 48.2,
      y: 48.9,
      title: 'Samarinda',
      subtitle: 'Hub Galangan',
      tone: 'brand',
      placement: 'top',
    },
    {
      id: 'domestic',
      x: 26.8,
      y: 73.2,
      title: 'Pasar Domestik',
      subtitle: 'Indonesia',
      tone: 'navy',
      placement: 'bottom',
    },
    {
      id: 'international',
      x: 93.5,
      y: 12.8,
      title: 'Internasional',
      subtitle: 'Siap Melayani',
      tone: 'outline',
      placement: 'left',
    },
  ],
  rows: [
    {
      label: 'Fokus Pasar',
      en: 'Market Focus',
      pills: ['Domestik', 'Siap Melayani Internasional'],
    },
    {
      label: 'Mitra & Pengawasan',
      en: 'Partners',
      pills: ['BKI', 'KSOP Samarinda', 'PT Bunga Teratai Group'],
    },
  ],
} as const

export const quality = {
  intro:
    'Setiap pekerjaan mengacu pada prosedur, standar mutu, dan pengawasan keselamatan yang berlaku di industri perkapalan.',
  rows: [
    {
      label: 'Klasifikasi',
      text: 'Mengikuti prosedur dan pengawasan Biro Klasifikasi Indonesia (BKI).',
      tone: 'navy',
    },
    {
      label: 'Regulasi Pelayaran',
      text: 'Berkordinasi dengan KSOP Samarinda dalam pemenuhan ketentuan pelayaran.',
      tone: 'brand',
    },
    {
      label: 'Keselamatan Kerja',
      text: 'Menjalankan prosedur K3 di area galangan dan pekerjaan konstruksi.',
      tone: 'navy',
    },
    {
      label: 'Mutu Pekerjaan',
      text: 'Inspeksi dan pengawasan pada tahap konstruksi, perbaikan, dan docking.',
      tone: 'maroon',
    },
    {
      label: 'SDM Lokal',
      text: 'Memberdayakan tenaga kerja lokal dan membuka lapangan kerja baru.',
      tone: 'navy',
    },
  ],
  panels: [
    {
      kicker: 'Pengawasan Klasifikasi',
      title: 'BKI',
      subtitle: 'Biro Klasifikasi Indonesia',
      icon: 'shield',
    },
    {
      kicker: 'Regulasi Pelayaran',
      title: 'KSOP',
      subtitle: 'Samarinda',
      icon: 'clipboard',
    },
  ],
  note: 'Pengawasan dan prosedur kerja sesuai ketentuan yang berlaku di industri perkapalan.',
} as const

export const closing = {
  heading: 'Thank You for Your Interest',
  tagline: 'Terima kasih atas kepercayaan dan kerja sama Anda.',
  photos: [
    { src: '/images/closing-1.webp', alt: 'Kapal SYUKUR 09 di atas airbag di area galangan', width: 1200, height: 675 },
    { src: '/images/closing-2.webp', alt: 'Pekerja melakukan pengelasan di dalam ruang konstruksi kapal', width: 1200, height: 900 },
    { src: '/images/closing-3.webp', alt: 'Tugboat SYUKUR 78 di atas airbag saat proses docking', width: 1200, height: 900 },
  ],
} as const
