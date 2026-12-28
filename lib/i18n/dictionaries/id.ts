import type { Dictionary } from "../types";

/**
 * Bahasa Indonesia (default) locale dictionary.
 * `TODO` strings mark facts still to be confirmed with the business.
 */
const id: Dictionary = {
  seo: {
    homeTitle: "Sewa Sound System & Panggung Gresik, Surabaya | Trust Production",
  },
  nav: {
    home: "Beranda",
    services: "Layanan",
    events: "Acara",
    equipment: "Peralatan",
    gallery: "Galeri",
    contact: "Kontak",
  },
  cta: {
    getQuote: "Dapatkan Penawaran",
    getQuoteOnWhatsApp: "Dapatkan Penawaran via WhatsApp",
    quoteMessage:
      "Halo Trust Production, saya ingin meminta penawaran untuk acara saya.",
    enquire: "Tanya",
    enquireMessage:
      "Halo Trust Production, saya ingin bertanya tentang layanan berikut:",
    seeRecentEvents: "Lihat Acara Terbaru",
    viewGallery: "Lihat Galeri",
    learnMore: "Selengkapnya",
    backToTop: "Kembali ke atas",
  },
  header: {
    menu: "Menu",
    close: "Tutup",
    logoAlt: "logo",
  },
  hero: {
    eyebrow: "Event Production & Rental",
    headline: "Kami Siap Menjadikan Produksi Acara Anda Luar Biasa!",
    subheadline:
      "Organisasi acara end-to-end, sound system, panggung, dan lighting untuk pernikahan, korporat, konser, sekolah, komunitas, dan acara privat di Gresik, Surabaya, Sidoarjo, dan sekitarnya.",
    imageAlt: "Panggung produksi dengan rig lighting — teknologi & set-up nyata",
    trustItems: [
      { value: "50+", label: "acara yang telah dikerjakan", confirmed: true },
      { value: "2019", label: "tahun berdiri", confirmed: true },
      { value: "Lengkap", label: "paket peralatan tersedia", confirmed: true },
    ],
  },
  trustStrip: {
    label: "Bukti nyata, tidak dilebih-lebihkan.",
  },
  services: {
    eyebrow: "Layanan",
    heading: "Layanan Kami",
    intro:
      "Satu vendor tepercaya untuk kebutuhan produksi acara Anda — dari perencanaan hingga eksekusi teknis di lokasi.",
    items: [
      {
        id: "event-organizer",
        title: "Event Organizer & Manajemen",
        description:
          "Perencanaan penuh, koordinasi vendor, dan run-of-show sehingga acara Anda berjalan sesuai rencana.",
        imageAlt: "Proses koordinasi event organizer di lokasi",
        imagePublicId: "services/event-organizing/cover",
      },
      {
        id: "sound-system",
        title: "Sewa Sound System",
        description:
          "PA, monitor, mikrofon, dan mixing untuk memastikan suara jernih dan seimbang bagi seluruh audiens.",
        imageAlt: "Sound system dan konsol mixing di atas panggung",
        imagePublicId: "services/sound/cover",
        page: {
          title: "Sewa Sound System Gresik, Surabaya & Sidoarjo",
          description: "Sewa sound system untuk konser dan acara di Gresik, Surabaya, Sidoarjo: Turbosound, JBL, D&B, dan mixer Midas M32.",
          body: [
            "Trust Production menyewakan sound system untuk konser, acara sekolah, komunitas, dan acara lainnya di Gresik, Surabaya, Sidoarjo, dan sekitarnya.",
            "Sistem disusun sesuai skala acara, mulai dari main PA, subwoofer, side fill, dan monitor panggung sampai mixer digital untuk FOH dan monitor.",
          ],
        },
      },
      {
        id: "stage",
        title: "Sewa Panggung",
        description:
          "Stage, riser, truss, dan catwalk sesuai skala acara, dipasang kokoh dan aman.",
        imageAlt: "Panggung dan struktur truss yang dinyalakan",
        imagePublicId: "services/stage/cover",
        page: {
          title: "Sewa Panggung & Rigging Gresik, Surabaya & Sidoarjo",
          description: "Sewa panggung, rigging, dan barikade untuk konser dan acara di Gresik, Surabaya, Sidoarjo, dan sekitarnya.",
          body: [
            "Trust Production menyewakan panggung dan rigging untuk konser, acara sekolah, komunitas, dan acara lainnya di Gresik, Surabaya, Sidoarjo, dan sekitarnya.",
            "Ukuran panggung dan rigging disesuaikan dengan lokasi dan skala acara, lengkap dengan level drum, area FOH, dan barikade bila dibutuhkan.",
          ],
        },
      },
      {
        id: "lighting",
        title: "Lighting",
        description:
          "Pencahayaan panggung dan ambient, color wash, hingga follow spot untuk suasana yang tepat.",
        imageAlt: "Tata cahaya panggung dengan color wash",
        imagePublicId: "services/lighting/cover",
        page: {
          title: "Sewa Lighting Panggung Gresik, Surabaya & Sidoarjo",
          description: "Sewa lighting panggung di Gresik, Surabaya, Sidoarjo: moving beam, parled, fresnel, strobo, follow spot, dan hazer.",
          body: [
            "Trust Production menyewakan lighting panggung untuk konser, acara sekolah, komunitas, dan acara lainnya di Gresik, Surabaya, Sidoarjo, dan sekitarnya.",
            "Konfigurasi lampu disesuaikan dengan ukuran panggung dan konsep acara, dikendalikan lewat mixing console Avolites.",
          ],
        },
      },
      {
        id: "production",
        title: "Dukungan Produksi",
        description:
          "Generator, crew, backline, AV, dan kebutuhan operasional lain agar produksi berjalan lancar.",
        imageAlt: "Crew produksi mempersiapkan peralatan di lokasi",
        imagePublicId: "services/production/cover",
      },
    ],
  },
  whyUs: {
    eyebrow: "Mengapa Kami",
    heading: "Mengapa klien memesan kami",
    intro:
      "Fokus pada eksekusi yang profesional, tepat waktu, dan aman. Berikut hal-hal yang kami jaga konsisten.",
    imageAlt: "Set-up rapi dan crew bekerja di lokasi acara",
    points: [
      { title: "Crew profesional & tepat waktu", text: "Pemasangan terjadwal dan disiplin di lokasi.", confirmed: false }, // TODO: confirm
      { title: "Kualitas konsisten &  standar nasional", text: "Standar peralatan yang sama di setiap acara.", confirmed: false }, // TODO: confirm
      { title: "Penawaran responsif", text: "Proses penawaran yang cepat dan komunikatif.", confirmed: false }, // TODO: soften SLA unless confirmed
      { title: "Portofolio nyata lintas jenis acara", text: "Rekam jejak eksekusi di berbagai tipe acara.", confirmed: false }, // TODO: confirm
      { title: "Set-up bersih & aman", text: "Instalasi rapi dengan memperhatikan keselamatan penonton.", confirmed: false }, // TODO: confirm
      { title: "Projek yang nyata lintas segala macam jenis acara", text: "Rekam jejak eksekusi di berbagai tipe acara.", confirmed: false }, // TODO: confirm
    ],
  },
  portfolio: {
    eyebrow: "Portofolio",
    heading: "Produksi Terbaru",
    intro:
      "Aktivitas acara nyata yang telah kami kerjakan.",
    placeholder: {
      heading: "Portofolio penuh akan segera hadir",
      text: "Kami sedang mengumpulkan dokumentasi acara nyata. Hubungi kami untuk melihat hasil karya atau berdiskusi tentang acara Anda.",
    },
    ctaLabel: "Bicarakan acara Anda",
  },
  ctaBand: {
    heading: "Siap mewujudkan acara Anda?",
    text: "Dapatkan penawaran dan jadwal — responsif, tanpa komitmen untuk bertanya.",
    primaryLabel: "Tanya via WhatsApp",
    secondaryLabel: "Bicarakan Acara Anda",
  },
  contact: {
    eyebrow: "Kontak",
    heading: "Mari bicarakan acara Anda",
    intro:
      "Kirim detail acara Anda via WhatsApp dan tim kami akan merespons dengan penawaran.",
    whatsappLabel: "Chat WhatsApp",
    directTitle: "Informasi langsung",
    whatsappNumberLabel: "WhatsApp",
    emailLabel: "Email",
    instagramLabel: "Instagram",
    phoneLabel: "Telepon",
    areaLabel: "Area layanan",
  },
  form: {
    title: "Formulir Permintaan Penawaran",
    intro:
      "Isi detail acara Anda, lalu kirim langsung ke WhatsApp kami — pesan akan terisi otomatis.",
    nameLabel: "Nama",
    namePlaceholder: "Nama Anda",
    eventTypeLabel: "Jenis acara",
    eventTypePlaceholder: "Pernikahan, korporat, konser…",
    dateLabel: "Tanggal acara",
    venueLabel: "Lokasi / Venue",
    venuePlaceholder: "Nama venue dan kota",
    serviceLabel: "Layanan yang dibutuhkan",
    messageLabel: "Pesan",
    messagePlaceholder: "Ceritakan tentang acara Anda…",
    submitLabel: "Kirim Permintaan Penawaran",
    reopenLabel: "WhatsApp tidak terbuka? Klik di sini",
    waMessage: {
      intro: "Halo Trust Production, saya ingin meminta penawaran untuk acara berikut:",
      name: "Nama",
      eventType: "Jenis acara",
      date: "Tanggal acara",
      venue: "Lokasi / Venue",
      services: "Layanan yang dibutuhkan",
      message: "Pesan",
    },
  },
  footer: {
    tagline: "Organizer acara, sound system, panggung, dan produksi pendukung di Gresik, Surabaya, Sidoarjo, dan sekitarnya.", // TODO: confirm tagline
    navTitle: "Navigasi",
    contactTitle: "Kontak",
    legalTitle: "Legal",
    rightsReserved: "Hak cipta dilindungi.",
    localeSwitcherLabel: "Bahasa",
  },
  eventDetail: {
    back: "Kembali ke portofolio",
    provides: "Yang kami sediakan",
    gallery: "Galeri",
    close: "Tutup",
  },
  servicePage: {
    back: "Kembali ke layanan",
    equipment: "Peralatan yang pernah kami pakai",
    events: "Acara yang pernah kami kerjakan",
  },
  misc: {
    eventTypeTags: {
      wedding: "Pernikahan",
      corporate: "Korporat",
      concert: "Konser",
      school: "Sekolah",
      community: "Komunitas",
      private: "Privat",
    },
  },
};

export default id;
